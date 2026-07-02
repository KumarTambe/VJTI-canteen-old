const Dish = require('../models/Dish');
const Message = require('../models/Message');

async function addDish(req, res) {
  try {
    const { name, category, wait_time } = req.body;

    if (!name || !category || !wait_time) {
      return res.status(400).json({ error: 'Name, category, and wait_time are required' });
    }

    const validWaitTimes = ['3 minutes', '7 minutes', 'more than 15 minutes'];
    if (!validWaitTimes.includes(wait_time)) {
      return res.status(400).json({ error: 'Invalid wait_time. Must be one of: 3 minutes, 7 minutes, more than 15 minutes' });
    }

    const dish = await Dish.create(name, category, wait_time);
    return res.json({ success: true, dish });
  } catch (error) {
    console.error('Error adding dish:', error);
    return res.status(500).json({ error: 'Failed to add dish' });
  }
}

async function deleteDish(req, res) {
  try {
    const { id } = req.params;
    const result = await Dish.delete(id);

    if (!result.deleted) {
      return res.status(404).json({ error: 'Dish not found' });
    }

    return res.json({ success: true, message: 'Dish deleted successfully' });
  } catch (error) {
    console.error('Error deleting dish:', error);
    return res.status(500).json({ error: 'Failed to delete dish' });
  }
}

async function deleteMessage(req, res) {
  try {
    const { id } = req.params;
    const message = await Message.findById(id);

    if (!message) {
      return res.status(404).json({ error: 'Message not found' });
    }

    const result = await Message.delete(id);

    if (!result.deleted) {
      return res.status(404).json({ error: 'Message not found' });
    }

    // Update dish message count
    await Dish.decrementMessageCount(message.dish_id);

    return res.json({ success: true, message: 'Message deleted successfully' });
  } catch (error) {
    console.error('Error deleting message:', error);
    return res.status(500).json({ error: 'Failed to delete message' });
  }
}

module.exports = { addDish, deleteDish, deleteMessage };

