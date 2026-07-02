const Message = require('../models/Message');
const Dish = require('../models/Dish');
const Rating = require('../models/Rating');

async function getMessages(req, res) {
  try {
    const { dishId } = req.params;
    const messages = await Message.findByDishId(dishId);
    return res.json({ success: true, messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    return res.status(500).json({ error: 'Failed to fetch messages' });
  }
}

async function sendMessage(req, res) {
  try {
    const { dishId } = req.params;
    const { username, message } = req.body;

    if (!username || !message) {
      return res.status(400).json({ error: 'Username and message are required' });
    }

    const newMessage = await Message.create(dishId, username, message);
    await Dish.incrementMessageCount(dishId);

    return res.json({ success: true, message: newMessage });
  } catch (error) {
    console.error('Error sending message:', error);
    return res.status(500).json({ error: 'Failed to send message' });
  }
}

async function rateDish(req, res) {
  try {
    const { dishId } = req.params;
    const { username, rating } = req.body;

    if (!username || !rating || rating < 1 || rating > 5) {
      return res.status(400).json({ error: 'Valid username and rating (1-5) are required' });
    }

    await Rating.createOrUpdate(dishId, username, rating);
    await Dish.updateAverageRating(dishId);

    return res.json({ success: true, message: 'Rating saved' });
  } catch (error) {
    console.error('Error rating dish:', error);
    return res.status(500).json({ error: 'Failed to save rating' });
  }
}

async function getUserRating(req, res) {
  try {
    const { dishId } = req.params;
    const { username } = req.query;

    if (!username) {
      return res.status(400).json({ error: 'Username is required' });
    }

    const rating = await Rating.findByDishAndUser(dishId, username);
    return res.json({ success: true, rating: rating ? rating.rating : null });
  } catch (error) {
    console.error('Error fetching user rating:', error);
    return res.status(500).json({ error: 'Failed to fetch rating' });
  }
}

module.exports = { getMessages, sendMessage, rateDish, getUserRating };

