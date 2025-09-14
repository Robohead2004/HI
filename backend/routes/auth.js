import express from 'express';
import passport from 'passport';
const router = express.Router();

// Google OAuth routes
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);

router.get('/google/callback',
  passport.authenticate('google', { failureRedirect: `${process.env.CLIENT_URL}/login` }),
  (req, res) => {
    // Check if user needs to complete profile
    if (!req.user.phone || !req.user.role) {
      res.redirect(`${process.env.CLIENT_URL}/complete-profile`);
    } else {
      res.redirect(`${process.env.CLIENT_URL}/dashboard`);
    }
  }
);

// Logout route
router.post('/logout', (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({ error: 'Logout failed' });
    }
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.json({ message: 'Logged out successfully' });
    });
  });
});

// Check authentication status
router.get('/status', (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      authenticated: true,
      user: req.user,
      profileComplete: !!(req.user.phone && req.user.role)
    });
  } else {
    res.json({ authenticated: false });
  }
});

export default router;