require('dotenv').config();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALTROUNDS || '10');
const JWT_SECRET = process.env.JWT_SECRET || 'secret';

async function signup(req, res) {
  try {
    const { name, email, password, role = 'operator' } = req.body;
    if (!name || !email || !password) return res.status(400).json({ message: 'name,email,password required' });

    // find role
    const roleObj = await Role.findOne({ where: { name: role } });
    if (!roleObj) return res.status(400).json({ message: 'invalid role' });

    const hashed = await bcrypt.hash(password, SALT_ROUNDS);

    const user = await User.create({ name, email, password_hash: hashed, role_id: roleObj.id });
    return res.status(201).json({ id: user.id, name: user.name, email: user.email });
  } catch (err) {
    console.error(err);
    if (err.name === 'SequelizeUniqueConstraintError') return res.status(400).json({ message: 'email already exists' });
    return res.status(500).json({ message: 'server error' });
  }
}

async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email,password required' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(401).json({ message: 'invalid credentials' });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ message: 'invalid credentials' });

    const token = jwt.sign({ id: user.id, email: user.email, role_id: user.role_id }, JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
    return res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'server error' });
  }
}

module.exports = { signup, login };
