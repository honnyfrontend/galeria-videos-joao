const express = require('express');
const videoController = require('../controllers/videoController');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/upload', upload.single('video'), videoController.uploadVideo);
router.get('/', videoController.getVideos);

module.exports = router;