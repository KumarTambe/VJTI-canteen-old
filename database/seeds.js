function seedDishes(db) {
  return new Promise((resolve, reject) => {
    const dishes = [
      // Meals
      { name: 'Thali', category: 'Meals', wait_time: '7 minutes' },
      { name: 'Paneer Tikka', category: 'Meals', wait_time: '7 minutes' },
      { name: 'Chole Bhature', category: 'Meals', wait_time: '7 minutes' },
      { name: 'Biryani', category: 'Meals', wait_time: 'more than 15 minutes' },
      { name: 'Pav Bhaji', category: 'Meals', wait_time: '7 minutes' },
      
      // Drinks
      { name: 'Caffeine', category: 'Drinks', wait_time: '3 minutes' },
      { name: 'Milkshakes', category: 'Drinks', wait_time: '7 minutes' },
      { name: 'Lassi', category: 'Drinks', wait_time: '3 minutes' },
      { name: 'Cold Drinks', category: 'Drinks', wait_time: '3 minutes' },
      
      // Refreshments
      { name: 'Samosa Pav', category: 'Refreshments', wait_time: '3 minutes' },
      { name: 'Vada Pav', category: 'Refreshments', wait_time: '3 minutes' },
      { name: 'Samosa Usal', category: 'Refreshments', wait_time: '7 minutes' },
      { name: 'Misal', category: 'Refreshments', wait_time: '7 minutes' },
      { name: 'Medu Wada Sambar', category: 'Refreshments', wait_time: '7 minutes' },
      { name: 'Idli Sambar', category: 'Refreshments', wait_time: '7 minutes' },
      
      // Chinese
      { name: 'Triple Schezwan Fried Rice', category: 'Chinese', wait_time: 'more than 15 minutes' },
      { name: 'Plain Fried Rice', category: 'Chinese', wait_time: 'more than 15 minutes' },
      { name: 'Schezwan Noodles', category: 'Chinese', wait_time: 'more than 15 minutes' }
    ];

    let completed = 0;
    const total = dishes.length;

    if (total === 0) {
      return resolve();
    }

    dishes.forEach(dish => {
      db.run(`
        INSERT OR IGNORE INTO dishes (name, category, wait_time, average_rating, message_count)
        VALUES (?, ?, ?, 0, 0)
      `, [dish.name, dish.category, dish.wait_time], (err) => {
        if (err) {
          console.error(`Error seeding dish ${dish.name}:`, err);
          return reject(err);
        }
        completed++;
        if (completed === total) {
          resolve();
        }
      });
    });
  });
}

module.exports = { seedDishes };

