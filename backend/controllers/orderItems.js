const OrderItem = require('../schemas/OrderItem');

module.exports = {
  // Get items for a specific order
  getByOrder: async (req, res) => {
    try {
      const items = await OrderItem.find({ order: req.params.orderId });
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create order item
  create: async (req, res) => {
    try {
      const item = new OrderItem(req.body);
      await item.save();
      res.status(201).json(item);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
