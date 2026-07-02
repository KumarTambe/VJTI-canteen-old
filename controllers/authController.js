const User = require('../models/User');

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'vjti@canteen123';

async function login(req, res) {
  try {
    const { username, password } = req.body;

    // Admin login
    if (username === 'vjti_admin') {
      if (password !== ADMIN_PASSWORD) {
        return res.status(401).json({ error: 'Invalid admin credentials' });
      }
      return res.json({
        success: true,
        user: { username: 'vjti_admin', role: 'admin' },
        adminToken: Buffer.from(`${username}:${password}`).toString('base64')
      });
    }

    // Student login
    if (!username || username.trim().length < 2) {
      return res.status(400).json({ error: 'Username must be at least 2 characters' });
    }

    const user = await User.findOrCreate(username.trim());
    return res.json({
      success: true,
      user: { username: user.username, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ error: 'Login failed' });
  }
}

async function register(req, res) {
  try {
    const { username } = req.body;
    const user = await User.findOrCreate(username);
    return res.json({ success: true, user: { username: user.username, role: user.role } });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Registration failed' });
  }
}

module.exports = { login, register };
