const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  filename: String,
  url: String,
  public_id: String,
}, { timestamps: true });

module.exports = mongoose.model('Video', videoSchema);