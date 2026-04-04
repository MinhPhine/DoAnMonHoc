const Order = require('../schemas/Order');

module.exports = {
  // Get all orders for the logged-in user
  getOrders: async (req, res) => {
    try {
      const orders = await Order.find({ user: req.user.id });
      res.json(orders);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create a new order
  createOrder: async (req, res) => {
    try {
      const newOrder = new Order({ ...req.body, user: req.user.id });
      const order = await newOrder.save();
      res.status(201).json(order);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // Update order status/details
  updateOrder: async (req, res) => {
    try {
      const order = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(order);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
