const { getDatabase, saveDatabase } = require('../database/init');

class User {
  static async findByUsername(username) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    stmt.bind([username]);
    if (stmt.step()) {
      const row = stmt.getAsObject();
      stmt.free();
      return row;
    }
    stmt.free();
    return null;
  }

  static async create(username, role = 'student') {
    const db = await getDatabase();
    db.run('INSERT INTO users (username, role) VALUES (?, ?)', [username, role]);
    saveDatabase();
    const stmt = db.prepare('SELECT * FROM users WHERE username = ?');
    stmt.bind([username]);
    let user = null;
    if (stmt.step()) user = stmt.getAsObject();
    stmt.free();
    return user;
  }

  static async findOrCreate(username) {
    const existing = await User.findByUsername(username);
    if (existing) return existing;
    return await User.create(username);
  }
}

module.exports = User;
