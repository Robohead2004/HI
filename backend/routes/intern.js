import express from 'express';
import db from '../config/database.js';
import { ensureAuthenticated } from '../middleware/auth.js';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

// Get tasks assigned to intern
router.get('/tasks', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Intern') {
      return res.status(403).json({ error: 'Only interns can view their tasks' });
    }
    
    const [rows] = await db.execute(`
      SELECT t.*, u.name as created_by_name,
        CASE WHEN ts.submitted_at IS NOT NULL THEN 'submitted' ELSE 'pending' END as status,
        ts.submitted_at, ts.file_path,
        CASE WHEN ts.submitted_at > t.deadline THEN 'late' ELSE 'on_time' END as submission_status
      FROM tasks t 
      LEFT JOIN users u ON t.created_by = u.id 
      LEFT JOIN task_submissions ts ON t.id = ts.task_id AND ts.submitted_by = ?
      WHERE t.assigned_to = ? OR t.assigned_to IS NULL
      ORDER BY t.deadline ASC
    `, [req.user.id, req.user.id]);
    
    res.json(rows);
  } catch (err) {
    console.error('Get intern tasks error:', err);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// Submit task
router.post('/submit-task', ensureAuthenticated, upload.single('submission'), async (req, res) => {
  try {
    const { task_id } = req.body;
    if (!task_id) {
      return res.status(400).json({ error: 'Task ID is required' });
    }
    if (req.user.role !== 'Intern') {
      return res.status(403).json({ error: 'Only interns can submit tasks' });
    }
    
    // Check if task exists and is assigned to this intern
    const [tasks] = await db.execute(
      'SELECT * FROM tasks WHERE id = ? AND (assigned_to = ? OR assigned_to IS NULL)',
      [task_id, req.user.id]
    );
    
    if (tasks.length === 0) {
      return res.status(404).json({ error: 'Task not found or not assigned to you' });
    }
    
    const task = tasks[0];
    const submitted_at = new Date();
    const is_late = submitted_at > new Date(task.deadline);
    
    // Check if already submitted
    const [existing] = await db.execute(
      'SELECT * FROM task_submissions WHERE task_id = ? AND submitted_by = ?',
      [task_id, req.user.id]
    );
    
    if (existing.length > 0) {
      return res.status(400).json({ error: 'Task already submitted' });
    }
    
    await db.execute(
      'INSERT INTO task_submissions (task_id, submitted_by, submitted_at, file_path, is_late) VALUES (?, ?, ?, ?, ?)',
      [task_id, req.user.id, submitted_at, req.file ? req.file.filename : null, is_late]
    );
    
    res.json({ 
      message: is_late ? 'Task submitted (Late Submission)' : 'Task submitted successfully',
      is_late 
    });
  } catch (err) {
    console.error('Submit task error:', err);
    res.status(500).json({ error: 'Failed to submit task' });
  }
});

// Get meetings for intern
router.get('/meetings', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Intern') {
      return res.status(403).json({ error: 'Only interns can view meetings' });
    }
    
    const [rows] = await db.execute(
      'SELECT * FROM meetings WHERE date_time >= NOW() ORDER BY date_time ASC'
    );
    
    res.json(rows);
  } catch (err) {
    console.error('Get meetings error:', err);
    res.status(500).json({ error: 'Failed to fetch meetings' });
  }
});

// Get internship progress
router.get('/progress', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Intern') {
      return res.status(403).json({ error: 'Only interns can view their progress' });
    }

    console.log('Getting progress for user:', req.user.id); // Debug log

    // Get user's internship details from internship_durations table
    const [durationRows] = await db.execute(
      'SELECT * FROM internship_durations WHERE intern_id = ?',
      [req.user.id]
    );

    console.log('Internship duration data:', durationRows[0]); // Debug log

    if (durationRows.length === 0) {
      return res.json({
        internship_set: false,
        message: 'Internship duration not set by admin yet'
      });
    }

    const duration = durationRows[0];
    const now = new Date();
    const start = new Date(duration.start_date);
    const end = new Date(duration.end_date);

    const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    const elapsedDays = Math.ceil((now - start) / (1000 * 60 * 60 * 24));
    const remainingDays = Math.max(0, Math.ceil((end - now) / (1000 * 60 * 60 * 24)));

    const progressPercentage = Math.min(100, Math.max(0, (elapsedDays / totalDays) * 100));

    // Get task completion stats - tasks assigned to this intern or all interns
    const [taskStats] = await db.execute(`
      SELECT
        COUNT(*) as total_tasks,
        COUNT(ts.id) as completed_tasks
      FROM tasks t
      LEFT JOIN task_submissions ts ON t.id = ts.task_id AND ts.submitted_by = ?
      WHERE t.assigned_to = ? OR t.assigned_to IS NULL
    `, [req.user.id, req.user.id]);

    console.log('Task stats:', taskStats[0]); // Debug log

    const stats = taskStats[0];
    const taskCompletionPercentage = stats.total_tasks > 0 ?
      (stats.completed_tasks / stats.total_tasks) * 100 : 0;

    const isCompleted = progressPercentage >= 100 && taskCompletionPercentage >= 100;

    const progressData = {
      internship_set: true,
      start_date: start.toISOString().split('T')[0],
      end_date: end.toISOString().split('T')[0],
      duration_months: duration.duration_months,
      total_days: totalDays,
      elapsed_days: elapsedDays,
      remaining_days: remainingDays,
      progress_percentage: Math.round(progressPercentage),
      total_tasks: stats.total_tasks,
      completed_tasks: stats.completed_tasks,
      task_completion_percentage: Math.round(taskCompletionPercentage),
      is_completed: isCompleted,
      can_generate_certificate: isCompleted
    };

    console.log('Sending progress data:', progressData); // Debug log

    res.json(progressData);
  } catch (err) {
    console.error('Get progress error:', err);
    res.status(500).json({ error: 'Failed to fetch progress' });
  }
});

// Intern: get all notifications (messages sent to all interns or to this intern)
router.get('/notifications', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Intern') return res.status(403).json({ error: 'Only interns can view notifications' });
    const [rows] = await db.execute(
      'SELECT * FROM messages WHERE target_role = ? OR receiver_id = ?',
      ['Intern', req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch notifications' });
  }
});

export default router;
