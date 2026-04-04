const Address = require('../schemas/Address');

const addressController = {
  getAddresses: async (req, res) => {
    try {
      const addresses = await Address.find({ user: req.user.id }).sort({ isDefault: -1, createdAt: -1 });
      res.json(addresses);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
  create: async (req, res) => {
    try {
      if (req.body.isDefault) {
        await Address.updateMany({ user: req.user.id }, { isDefault: false });
      }
      const address = new Address({ ...req.body, user: req.user.id });
      await address.save();
      res.status(201).json(address);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  update: async (req, res) => {
    try {
      if (req.body.isDefault) {
        await Address.updateMany({ user: req.user.id }, { isDefault: false });
      }
      const address = await Address.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(address);
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  },
  delete: async (req, res) => {
    try {
      await Address.findByIdAndDelete(req.params.id);
      res.json({ message: 'Address deleted' });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
};

module.exports = addressController;

