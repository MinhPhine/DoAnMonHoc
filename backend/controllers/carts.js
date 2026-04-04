const Cart = require('../schemas/Cart');

const cartController = {
  getCart: async (req, res) => {
    try {
      const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
      res.json(cart);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  updateCart: async (req, res) => {
    try {
      let cart = await Cart.findOne({ user: req.user.id });
      if (!cart) cart = new Cart({ user: req.user.id, items: [] });
      cart.items = req.body.items;
      await cart.save();
      const updatedCart = await Cart.findOne({ user: req.user.id }).populate('items.product');
      res.json(updatedCart);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = cartController;
