const ensureAuthenticated = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Not authenticated' });
};

const ensureProfileComplete = (req, res, next) => {
  if (req.isAuthenticated() && req.user.phone && req.user.role) {
    return next();
  }
  res.status(400).json({ error: 'Profile incomplete' });
};

export {
  ensureAuthenticated,
  ensureProfileComplete
};