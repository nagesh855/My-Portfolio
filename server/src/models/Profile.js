const mongoose = require('mongoose');

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    handle: { type: String, required: true },
    role: { type: String, required: true },
    program: { type: String, required: true },
    location: { type: String, required: true },
    status: { type: String, required: true },
    languages: [{ type: String }],
    about: { type: String, required: true },
    stats: {
      problemsSolved: { type: Number, default: 0 },
      certificates: { type: Number, default: 0 },
      careerPoints: { type: Number, default: 0 },
      longestStreakDays: { type: Number, default: 0 },
      rank: { type: String, default: 'Master' },
      platform: { type: String, default: 'CareerEzi' },
    },
    github: { type: String, required: true },
    education: {
      degree: { type: String, required: true },
      institution: { type: String, required: true },
      university: { type: String, required: true },
      duration: { type: String, required: true },
      percentage: { type: String, required: true },
    },
    achievement: {
      title: { type: String, required: true },
      date: { type: String, required: true },
    },
    skillsVerified: [{ type: String }],
    otherSkills: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Profile', profileSchema);
