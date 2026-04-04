const SystemLog = require('../schemas/SystemLog');

module.exports = {
  // Get all system logs (Admin only)
  getLogs: async (req, res) => {
    try {
      const logs = await SystemLog.find()
        .populate('user', 'fullname email')
        .sort({ createdAt: -1 });
      res.json(logs);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  // Create a new log entry
  createLog: async (req, res) => {
    try {
      const log = new SystemLog({
        ...req.body,
        user: req.user ? req.user.id : null
      });
      await log.save();
      res.status(201).json(log);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};
