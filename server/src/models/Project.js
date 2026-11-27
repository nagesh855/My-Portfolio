const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    type: { type: String, default: 'solo' },
    timeline: { type: String, required: true },
    technologies: [{ type: String }],
    description: { type: String, required: true },
    features: [{ type: String }],
    sourceUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Project', projectSchema);
