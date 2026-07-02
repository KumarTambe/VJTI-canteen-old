const express = require('express');
const router = express.Router();
const { getAllDishes, getDishesByCategory, getTrendingDishes } = require('../controllers/dishController');

router.get('/', getAllDishes);
router.get('/category/:category', getDishesByCategory);
router.get('/trending', getTrendingDishes);

module.exports = router;

