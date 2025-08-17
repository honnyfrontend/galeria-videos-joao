const Video = require('../models/video');

exports.uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Nenhum arquivo enviado' });
    }
    
    const video = new Video({
      filename: req.file.originalname,
      url: req.file.path, // Cloudinary retorna 'path' ou 'secure_url'
      public_id: req.file.filename,
    });
    
    await video.save();
    res.status(201).json(video);
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ error: err.message });
  }
};

exports.getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    console.error('Get videos error:', err);
    res.status(500).json({ error: err.message });
  }
};