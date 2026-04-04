const Article = require('../schemas/Article');

module.exports = {
  getAll: async (req, res) => {
    try {
      const articles = await Article.find({ status: 'published' })
        .populate('author', 'fullname email')
        .populate('category')
        .sort({ createdAt: -1 });
      res.json(articles);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  getBySlug: async (req, res) => {
    try {
      const article = await Article.findOne({ slug: req.params.slug })
        .populate('author', 'fullname email');
      if (!article) return res.status(404).json({ message: 'Không tìm thấy bài viết' });
      article.views += 1;
      await article.save();
      res.json(article);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  create: async (req, res) => {
    try {
      const newArticle = new Article({ ...req.body, author: req.user.id });
      const article = await newArticle.save();
      res.status(201).json(article);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  update: async (req, res) => {
    try {
      const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(article);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  remove: async (req, res) => {
    try {
      await Article.findByIdAndDelete(req.params.id);
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
