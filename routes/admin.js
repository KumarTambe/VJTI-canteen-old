const express = require('express');
const router = express.Router();
const { authenticateAdmin } = require('../middleware/auth');
const { addDish, deleteDish, deleteMessage } = require('../controllers/adminController');

router.post('/add-dish', authenticateAdmin, addDish);
router.delete('/delete-dish/:id', authenticateAdmin, deleteDish);
router.delete('/delete-message/:id', authenticateAdmin, deleteMessage);

module.exports = router;

