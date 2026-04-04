const Notification = require('../schemas/Notification');

const notificationController = {
  getNotifications: async (req, res) => {
    try {
      const notifications = await Notification.find({ user: req.user.id }).sort({ createdAt: -1 });
      res.json(notifications);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  readAll: async (req, res) => {
    try {
      await Notification.updateMany({ user: req.user.id, isRead: false }, { isRead: true });
      res.json({ message: 'All notifications marked as read' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  readOne: async (req, res) => {
    try {
      const notification = await Notification.findByIdAndUpdate(req.params.id, { isRead: true }, { new: true });
      res.json(notification);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = notificationController;

