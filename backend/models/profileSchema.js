const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  skills: {
    type: [String],
    required: true,
  },
  projects: {
    type: [String],
    required: true,
  },
  experience: {
    type: [String],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Profile", profileSchema);
