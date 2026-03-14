const express = require('express');
const multer = require('multer');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const cloudinary = require('cloudinary').v2;

const router = express.Router();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'ecommerce_products',
    allowedFormats: ['jpeg', 'png', 'jpg'],
  },
});

const upload = multer({ storage: storage });

router.post('/', upload.single('image'), (req, res) => {
  if (req.file && req.file.path) {
    res.json({
        message: 'Image Uploaded successfully',
        imageUrl: req.file.path
    });
  } else {
      res.status(400).json({ message: 'Image upload failed' });
  }
});

router.post('/multiple', upload.array('images', 10), (req, res) => {
  if (req.files && req.files.length > 0) {
    const imageUrls = req.files.map(file => file.path);
    res.json({
        message: 'Images Uploaded successfully',
        imageUrls: imageUrls
    });
  } else {
      res.status(400).json({ message: 'Images upload failed' });
  }
});

module.exports = router;
