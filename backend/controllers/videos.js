const Video = require('../schemas/Video');

module.exports = {
  // Get all videos
  getAll: async (req, res) => {
    try {
      const filter = { status: 'published' };
      if (req.query.category) filter.category = req.query.category;
      const videos = await Video.find(filter)
        .populate('author', 'fullname')
        .populate('product', 'name slug images')
        .sort({ createdAt: -1 });
      res.json(videos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Get video by slug
  getBySlug: async (req, res) => {
    try {
      const video = await Video.findOne({ slug: req.params.slug })
        .populate('author', 'fullname')
        .populate('product', 'name slug images specs');
      if (!video) return res.status(404).json({ message: 'Không tìm thấy video' });
      video.views += 1;
      await video.save();
      res.json(video);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create a new video entry (Admin only)
  create: async (req, res) => {
    try {
      const video = new Video({ ...req.body, author: req.user.id });
      await video.save();
      res.status(201).json(video);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
