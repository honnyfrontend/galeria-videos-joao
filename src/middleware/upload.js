const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('../config/cloudinary');

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'videos',
    resource_type: 'auto', // Mudado para 'auto' para detectar automaticamente o tipo
    allowed_formats: ['mp4', 'mov', 'avi', 'mkv'],
    format: async (req, file) => {
      const ext = file.originalname.split('.').pop();
      return ext.toLowerCase();
    },
  },
});

const upload = multer({ 
  storage,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB
  }
});

module.exports = upload;