const mongoose = require('mongoose');

const certificateSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    issuer: { type: String, required: true },
    issueDate: { type: String, required: true },
    verifiedBy: { type: String, default: 'CareerEzi' },
    isPlaceholder: { type: Boolean, default: false },
    credentialId: { type: String, default: '' },
    category: { type: String, default: 'AI & Engineering' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Certificate', certificateSchema);
