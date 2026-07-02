const express = require('express');
const router = express.Router();
const { getMessages, sendMessage, rateDish, getUserRating } = require('../controllers/chatController');

router.get('/:dishId', getMessages);
router.post('/:dishId', sendMessage);
router.post('/:dishId/rate', rateDish);
router.get('/:dishId/rating', getUserRating);

module.exports = router;

