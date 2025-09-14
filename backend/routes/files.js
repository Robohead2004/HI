import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import db from '../config/database.js';
import { ensureAuthenticated } from '../middleware/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const router = express.Router();

// Ensure uploads folder exists
const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});
const upload = multer({ storage });

/* -------------------- FILE UPLOAD -------------------- */
router.post('/upload', ensureAuthenticated, upload.single('file'), async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ error: 'Only admins can upload files' });
    }

    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded. Please select a file first.' });
    }

    const filename = req.file.filename;
    // Store relative path instead of full OS path
    const filepath = path.join('uploads', filename);

    // Save file record into DB (shared with all interns by default)
    await db.execute(
      `INSERT INTO shared_files (file_name, file_path, uploaded_by, intern_id)
       VALUES (?, ?, ?, NULL)`,
      [filename, filepath, req.user.id]
    );

    res.json({
      message: '✅ File uploaded and shared successfully!',
      filename,
      url: `/api/files/${filename}`
    });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: 'File upload failed due to a server error.' });
  }
});

/* -------------------- LIST FILES (ADMIN) -------------------- */
router.get('/all', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ error: 'Only admins can view all files' });
    }

    const [files] = await db.execute(
      `SELECT id, file_name, file_path, uploaded_by, intern_id, created_at
       FROM shared_files
       ORDER BY created_at DESC`
    );

    res.json(files);
  } catch (err) {
    console.error('List files error:', err);
    res.status(500).json({ error: 'Failed to list files' });
  }
});

/* -------------------- LIST FILES (INTERN) -------------------- */
router.get('/my', ensureAuthenticated, async (req, res) => {
  try {
    if (req.user.role !== 'Intern') {
      return res.status(403).json({ error: 'Only interns can view their files' });
    }

    const [files] = await db.execute(
      `SELECT id, file_name, file_path, uploaded_by, created_at
       FROM shared_files
       WHERE intern_id IS NULL OR intern_id = ?
       ORDER BY created_at DESC`,
      [req.user.id]
    );

    res.json(files);
  } catch (err) {
    console.error('List intern files error:', err);
    res.status(500).json({ error: 'Failed to fetch intern files' });
  }
});

/* -------------------- DOWNLOAD FILE -------------------- */
router.get('/download/:id', ensureAuthenticated, async (req, res) => {
  try {
    const fileId = req.params.id;

    const [rows] = await db.execute(
      'SELECT * FROM shared_files WHERE id = ?',
      [fileId]
    );

    if (rows.length === 0) return res.status(404).json({ error: 'File not found' });

    const file = rows[0];

    // Intern restriction: they can only download their files or global files
    if (req.user.role === 'Intern' && file.intern_id && file.intern_id !== req.user.id) {
      return res.status(403).json({ error: 'Not authorized to access this file' });
    }

    const filePath = path.resolve(file.file_path);
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found on server' });
    }

    res.download(filePath, file.file_name);
  } catch (err) {
    console.error('Download error:', err);
    res.status(500).json({ error: 'Failed to download file' });
  }
});

export default router;
