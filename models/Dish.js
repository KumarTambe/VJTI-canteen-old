const { getDatabase, saveDatabase } = require('../database/init');

class Dish {
  static async findAll() {
    const db = await getDatabase();
    const result = db.exec('SELECT * FROM dishes ORDER BY name');
    if (!result.length) return [];
    return result[0].values.map(row => ({
      id: row[0], name: row[1], category: row[2],
      average_rating: row[3], wait_time: row[4], message_count: row[5]
    }));
  }

  static async findByCategory(category) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM dishes WHERE category = ? ORDER BY name');
    stmt.bind([category]);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }

  static async findById(id) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM dishes WHERE id = ?');
    stmt.bind([id]);
    let row = null;
    if (stmt.step()) row = stmt.getAsObject();
    stmt.free();
    return row;
  }

  static async getTrending(limit = 5) {
    const db = await getDatabase();
    const stmt = db.prepare(`
      SELECT d.*, 
             COUNT(CASE WHEN m.timestamp >= datetime('now', '-24 hours') THEN 1 END) as recent_message_count
      FROM dishes d
      LEFT JOIN messages m ON d.id = m.dish_id
      GROUP BY d.id
      ORDER BY recent_message_count DESC, d.message_count DESC
      LIMIT ?
    `);
    stmt.bind([limit]);
    const rows = [];
    while (stmt.step()) rows.push(stmt.getAsObject());
    stmt.free();
    return rows;
  }

  static async create(name, category, wait_time) {
    const db = await getDatabase();
    db.run('INSERT INTO dishes (name, category, wait_time, average_rating, message_count) VALUES (?, ?, ?, 0, 0)',
      [name, category, wait_time]);
    saveDatabase();
    const stmt = db.prepare('SELECT * FROM dishes WHERE name = ? AND category = ? ORDER BY id DESC LIMIT 1');
    stmt.bind([name, category]);
    let row = null;
    if (stmt.step()) row = stmt.getAsObject();
    stmt.free();
    return row;
  }

  static async delete(id) {
    const db = await getDatabase();
    db.run('DELETE FROM dishes WHERE id = ?', [id]);
    saveDatabase();
    return { deleted: true };
  }

  static async incrementMessageCount(dishId) {
    const db = await getDatabase();
    db.run('UPDATE dishes SET message_count = message_count + 1 WHERE id = ?', [dishId]);
    saveDatabase();
  }

  static async decrementMessageCount(dishId) {
    const db = await getDatabase();
    db.run('UPDATE dishes SET message_count = MAX(0, message_count - 1) WHERE id = ?', [dishId]);
    saveDatabase();
  }

  static async updateAverageRating(dishId) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT AVG(rating) as avg_rating FROM ratings WHERE dish_id = ?');
    stmt.bind([dishId]);
    let avgRating = 0;
    if (stmt.step()) {
      const row = stmt.getAsObject();
      avgRating = row.avg_rating || 0;
    }
    stmt.free();
    db.run('UPDATE dishes SET average_rating = ? WHERE id = ?', [avgRating, dishId]);
    saveDatabase();
    return avgRating;
  }
}

module.exports = Dish;
