const User = require('../schemas/User');
const Product = require('../schemas/Product');
const Article = require('../schemas/Article');
const Order = require('../schemas/Order');
const Comment = require('../schemas/Comment');
const Review = require('../schemas/Review');
const Video = require('../schemas/Video');
const SystemLog = require('../schemas/SystemLog');
const { logAction } = require('../utils/logger');

module.exports = {
  // ============ THỐNG KÊ TỔNG QUAN ============
  getStats: async (req, res) => {
    try {
      const [totalUsers, totalProducts, totalArticles, totalOrders, totalComments, totalReviews, totalVideos] = await Promise.all([
        User.countDocuments(),
        Product.countDocuments(),
        Article.countDocuments(),
        Order.countDocuments(),
        Comment.countDocuments(),
        Review.countDocuments(),
        Video.countDocuments()
      ]);
      res.json({ totalUsers, totalProducts, totalArticles, totalOrders, totalComments, totalReviews, totalVideos });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ NGƯỜI DÙNG ============
  getUsers: async (req, res) => {
    try {
      const users = await User.find({}).select('-password').sort({ createdAt: -1 });
      res.json(users);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  updateUserRole: async (req, res) => {
    try {
      const { role } = req.body;
      const user = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select('-password');
      await logAction({ action: 'UPDATE_USER_ROLE', module: 'Users', details: `Đổi role ${user.email} → ${role}`, userId: req.user.id, ip: req.ip });
      res.json(user);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteUser: async (req, res) => {
    try {
      const user = await User.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_USER', module: 'Users', details: `Xoá user: ${user.email}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ ĐƠN HÀNG ============
  getOrders: async (req, res) => {
    try {
      const orders = await Order.find({}).populate('user', 'fullname email').sort({ createdAt: -1 });
      res.json(orders);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  updateOrderStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const order = await Order.findByIdAndUpdate(req.params.id, { status }, { new: true });
      await logAction({ action: 'UPDATE_ORDER_STATUS', module: 'Orders', details: `Đổi trạng thái đơn hàng #${order._id} → ${status}`, userId: req.user.id, ip: req.ip });
      res.json(order);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ SẢN PHẨM ============
  getProducts: async (req, res) => {
    try {
      const products = await Product.find({}).sort({ createdAt: -1 });
      res.json(products);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteProduct: async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_PRODUCT', module: 'Products', details: `Xoá sản phẩm: ${product?.name}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ BÀI VIẾT ============
  getArticles: async (req, res) => {
    try {
      const articles = await Article.find({})
        .populate('author', 'fullname email')
        .sort({ createdAt: -1 });
      res.json(articles);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteArticle: async (req, res) => {
    try {
      const article = await Article.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_ARTICLE', module: 'Articles', details: `Xoá bài viết: ${article?.title}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  updateArticleStatus: async (req, res) => {
    try {
      const { status } = req.body;
      const article = await Article.findByIdAndUpdate(req.params.id, { status }, { new: true });
      await logAction({ action: 'UPDATE_ARTICLE_STATUS', module: 'Articles', details: `Đổi trạng thái bài viết "${article?.title}" → ${status}`, userId: req.user.id, ip: req.ip });
      res.json(article);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ BÌNH LUẬN ============
  getComments: async (req, res) => {
    try {
      const comments = await Comment.find({})
        .populate('user', 'fullname email')
        .populate('article', 'title slug')
        .sort({ createdAt: -1 });
      res.json(comments);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteComment: async (req, res) => {
    try {
      await Comment.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_COMMENT', module: 'Comments', details: `Xoá bình luận #${req.params.id}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ ĐÁNH GIÁ ============
  getReviews: async (req, res) => {
    try {
      const reviews = await Review.find({})
        .populate('user', 'fullname email')
        .populate('product', 'name slug images')
        .sort({ createdAt: -1 });
      res.json(reviews);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteReview: async (req, res) => {
    try {
      await Review.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_REVIEW', module: 'Reviews', details: `Xoá đánh giá #${req.params.id}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ QUẢN LÝ VIDEO ============
  getVideos: async (req, res) => {
    try {
      const videos = await Video.find({})
        .populate('author', 'fullname')
        .sort({ createdAt: -1 });
      res.json(videos);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  deleteVideo: async (req, res) => {
    try {
      const video = await Video.findByIdAndDelete(req.params.id);
      await logAction({ action: 'DELETE_VIDEO', module: 'Videos', details: `Xoá video: ${video?.title}`, userId: req.user.id, ip: req.ip });
      res.json({ message: 'Deleted successfully' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // ============ SYSTEM LOGS ============
  getSystemLogs: async (req, res) => {
    try {
      const logs = await SystemLog.find()
        .populate('user', 'fullname email')
        .sort({ createdAt: -1 })
        .limit(200);
      res.json(logs);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};
