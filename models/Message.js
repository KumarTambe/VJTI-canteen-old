const { getDatabase, saveDatabase } = require('../database/init');

class Message {
  static async findByDishId(dishId) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM messages WHERE dish_id = ? ORDER BY timestamp ASC');
    stmt.bind([dishId]);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }

  static async create(dishId, username, message) {
    const db = await getDatabase();
    db.run('INSERT INTO messages (dish_id, username, message) VALUES (?, ?, ?)',
      [dishId, username, message]);
    saveDatabase();
    const stmt = db.prepare('SELECT * FROM messages WHERE dish_id = ? AND username = ? ORDER BY id DESC LIMIT 1');
    stmt.bind([dishId, username]);
    let row = null;
    if (stmt.step()) row = stmt.getAsObject();
    stmt.free();
    return row;
  }

  static async delete(id) {
    const db = await getDatabase();
    db.run('DELETE FROM messages WHERE id = ?', [id]);
    saveDatabase();
    return { deleted: true };
  }

  static async findById(id) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM messages WHERE id = ?');
    stmt.bind([id]);
    let row = null;
    if (stmt.step()) row = stmt.getAsObject();
    stmt.free();
    return row;
  }
}

module.exports = Message;
