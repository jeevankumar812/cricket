
exports.protect = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (authHeader) {
    next();
  } else {
    res.status(401).json({ message: 'Not authorized' });
  }
};
