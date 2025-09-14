import express from 'express';
import db from '../config/database.js';
import { ensureAuthenticated } from '../middleware/auth.js';
const router = express.Router();

// Update user profile
router.post('/complete-profile', ensureAuthenticated, async (req, res) => {
  try {
    const { name, phone, role } = req.body;
    const userId = req.user.id;

    // Validate input
    if (!name || !phone || !role) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (!['Intern', 'Admin'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Update user in database
    await db.execute(
      'UPDATE users SET name = ?, phone = ?, role = ? WHERE id = ?',
      [name, phone, role, userId]
    );

    // Fetch updated user
    const [updatedUser] = await db.execute(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );

    // Update the user object in the session
    req.user = updatedUser[0];
    res.json({
      message: 'Profile updated successfully',
      user: updatedUser[0]
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

// Get user profile
router.get('/profile', ensureAuthenticated, (req, res) => {
  res.json({ user: req.user });
});

export default router;