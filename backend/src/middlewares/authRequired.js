const jwt = require('jsonwebtoken');
require('dotenv').config();

module.exports = function authRequired(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ message: 'Authorization required' });
  const token = header.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Invalid auth header' });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = payload;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};
