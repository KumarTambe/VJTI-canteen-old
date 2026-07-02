const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'vjti@canteen123';

function authenticateAdmin(req, res, next) {
  // Support both direct credentials and token-based auth
  const { username, password, adminToken } = req.body;

  // Token-based (from frontend sessionStorage)
  if (adminToken) {
    try {
      const decoded = Buffer.from(adminToken, 'base64').toString('utf-8');
      const [user, pass] = decoded.split(':');
      if (user === 'vjti_admin' && pass === ADMIN_PASSWORD) {
        req.user = { username: 'vjti_admin', role: 'admin' };
        return next();
      }
    } catch (e) {}
  }

  // Direct credentials
  if (username === 'vjti_admin' && password === ADMIN_PASSWORD) {
    req.user = { username: 'vjti_admin', role: 'admin' };
    return next();
  }

  return res.status(401).json({ error: 'Invalid admin credentials' });
}

module.exports = { authenticateAdmin };
