const initSqlJs = require('sql.js');
const path = require('path');
const fs = require('fs');

const DB_PATH = path.join(__dirname, 'canteen.db');

let db = null;
let SQL = null;

async function getDatabase() {
  if (!db) {
    SQL = await initSqlJs();
    if (fs.existsSync(DB_PATH)) {
      const fileBuffer = fs.readFileSync(DB_PATH);
      db = new SQL.Database(fileBuffer);
    } else {
      db = new SQL.Database();
    }
  }
  return db;
}

function saveDatabase() {
  if (db) {
    const data = db.export();
    const buffer = Buffer.from(data);
    fs.writeFileSync(DB_PATH, buffer);
  }
}

async function initDatabase() {
  const database = await getDatabase();

  database.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      role TEXT NOT NULL DEFAULT 'student'
    )
  `);

  database.run(`
    CREATE TABLE IF NOT EXISTS dishes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL,
      average_rating REAL DEFAULT 0,
      wait_time TEXT,
      message_count INTEGER DEFAULT 0
    )
  `);

  database.run(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dish_id INTEGER NOT NULL,
      username TEXT NOT NULL,
      message TEXT NOT NULL,
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (dish_id) REFERENCES dishes(id)
    )
  `);

  database.run(`
    CREATE TABLE IF NOT EXISTS ratings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      dish_id INTEGER NOT NULL,
      username TEXT NOT NULL,
      rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5),
      timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (dish_id) REFERENCES dishes(id),
      UNIQUE(dish_id, username)
    )
  `);

  // Create admin user
  database.run(`INSERT OR IGNORE INTO users (username, role) VALUES ('vjti_admin', 'admin')`);

  // Seed dishes
  await seedDishes(database);

  saveDatabase();
  console.log('Database initialized successfully');
}

async function seedDishes(database) {
  const dishes = [
    { name: 'Thali', category: 'Meals', wait_time: '7 minutes' },
    { name: 'Paneer Tikka', category: 'Meals', wait_time: '7 minutes' },
    { name: 'Chole Bhature', category: 'Meals', wait_time: '7 minutes' },
    { name: 'Biryani', category: 'Meals', wait_time: 'more than 15 minutes' },
    { name: 'Pav Bhaji', category: 'Meals', wait_time: '7 minutes' },
    { name: 'Caffeine', category: 'Drinks', wait_time: '3 minutes' },
    { name: 'Milkshakes', category: 'Drinks', wait_time: '7 minutes' },
    { name: 'Lassi', category: 'Drinks', wait_time: '3 minutes' },
    { name: 'Cold Drinks', category: 'Drinks', wait_time: '3 minutes' },
    { name: 'Samosa Pav', category: 'Refreshments', wait_time: '3 minutes' },
    { name: 'Vada Pav', category: 'Refreshments', wait_time: '3 minutes' },
    { name: 'Samosa Usal', category: 'Refreshments', wait_time: '7 minutes' },
    { name: 'Misal', category: 'Refreshments', wait_time: '7 minutes' },
    { name: 'Medu Wada Sambar', category: 'Refreshments', wait_time: '7 minutes' },
    { name: 'Idli Sambar', category: 'Refreshments', wait_time: '7 minutes' },
    { name: 'Triple Schezwan Fried Rice', category: 'Chinese', wait_time: 'more than 15 minutes' },
    { name: 'Plain Fried Rice', category: 'Chinese', wait_time: 'more than 15 minutes' },
    { name: 'Schezwan Noodles', category: 'Chinese', wait_time: 'more than 15 minutes' }
  ];

  dishes.forEach(dish => {
    database.run(
      `INSERT OR IGNORE INTO dishes (name, category, wait_time, average_rating, message_count) VALUES (?, ?, ?, 0, 0)`,
      [dish.name, dish.category, dish.wait_time]
    );
  });
}

module.exports = { initDatabase, getDatabase, saveDatabase };
