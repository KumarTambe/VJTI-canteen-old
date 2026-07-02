const { getDatabase, saveDatabase } = require('../database/init');

class Rating {
  static async createOrUpdate(dishId, username, rating) {
    const db = await getDatabase();
    const existing = await Rating.findByDishAndUser(dishId, username);
    if (existing) {
      db.run('UPDATE ratings SET rating = ?, timestamp = CURRENT_TIMESTAMP WHERE dish_id = ? AND username = ?',
        [rating, dishId, username]);
    } else {
      db.run('INSERT INTO ratings (dish_id, username, rating) VALUES (?, ?, ?)',
        [dishId, username, rating]);
    }
    saveDatabase();
    return { dishId, username, rating };
  }

  static async findByDishAndUser(dishId, username) {
    const db = await getDatabase();
    const stmt = db.prepare('SELECT * FROM ratings WHERE dish_id = ? AND username = ?');
    stmt.bind([dishId, username]);
    let row = null;
    if (stmt.step()) row = stmt.getAsObject();
    stmt.free();
    return row;
  }
}

module.exports = Rating;
