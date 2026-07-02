const Dish = require('../models/Dish');

async function getAllDishes(req, res) {
  try {
    const dishes = await Dish.findAll();
    return res.json({ success: true, dishes });
  } catch (error) {
    console.error('Error fetching dishes:', error);
    return res.status(500).json({ error: 'Failed to fetch dishes' });
  }
}

async function getDishesByCategory(req, res) {
  try {
    const { category } = req.params;
    const dishes = await Dish.findByCategory(category);
    return res.json({ success: true, dishes });
  } catch (error) {
    console.error('Error fetching dishes by category:', error);
    return res.status(500).json({ error: 'Failed to fetch dishes' });
  }
}

async function getTrendingDishes(req, res) {
  try {
    const dishes = await Dish.getTrending(5);
    return res.json({ success: true, dishes });
  } catch (error) {
    console.error('Error fetching trending dishes:', error);
    return res.status(500).json({ error: 'Failed to fetch trending dishes' });
  }
}

module.exports = { getAllDishes, getDishesByCategory, getTrendingDishes };

