const mongoose = require('mongoose');

const systemLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  module: { type: String, default: '' },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  details: { type: String },
  ipAddress: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('SystemLog', systemLogSchema);
