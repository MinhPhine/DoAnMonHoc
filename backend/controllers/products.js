const Product = require('../schemas/Product');

module.exports = {
  // Get all products
  getAll: async (req, res) => {
    try {
      let filter = {};
      if (req.query.category) {
        filter.category = { $regex: new RegExp(`^${req.query.category}$`, 'i') };
      }
      const products = await Product.find(filter);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Get featured products
  getFeatured: async (req, res) => {
    try {
      const products = await Product.find({ isFeatured: true }).limit(8);
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Get product by slug
  getBySlug: async (req, res) => {
    try {
      const product = await Product.findOne({ slug: req.params.slug });
      if (!product) return res.status(404).json({ message: 'Không tìm thấy sản phẩm' });
      res.json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create product
  create: async (req, res) => {
    try {
      const product = new Product(req.body);
      await product.save();
      res.status(201).json(product);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
