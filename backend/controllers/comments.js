const Comment = require('../schemas/Comment');

module.exports = {
  // Get comments for a specific article
  getByArticle: async (req, res) => {
    try {
      const comments = await Comment.find({ article: req.params.articleId }).populate('user', 'fullname email');
      res.json(comments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create a new comment
  create: async (req, res) => {
    try {
      const comment = new Comment({
        ...req.body,
        user: req.user.id
      });
      await comment.save();
      const populated = await Comment.findById(comment._id)
        .populate('user', 'fullname email');
      res.status(201).json(populated);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },

  // Delete a comment
  delete: async (req, res) => {
    try {
      await Comment.findByIdAndDelete(req.params.id);
      res.json({ message: 'Comment deleted' });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
