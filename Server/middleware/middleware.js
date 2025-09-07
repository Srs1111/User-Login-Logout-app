function authMiddleware(req, res, next) {
  if (!req.session.user) {
    return res.status(401).json({ error: "unauthorized - Please login" });
  }
  next();
}

module.exports = authMiddleware;
