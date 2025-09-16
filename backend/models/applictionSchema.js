const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true},
  jobDescription: {
    type: String,
    required: true,
  },
  coverLetter: {
    type: String,
    required: true,
  },
  highlights: {
    type: [String],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("User", userSchema);
