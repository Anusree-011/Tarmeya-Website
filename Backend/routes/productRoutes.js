const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { getProducts, createProduct } = require('../controllers/productController');

// Configure Multer for Image Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Images will be saved in an 'uploads' folder
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // Unique filename
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// Define Paths
router.get('/', getProducts);

// Use 'upload.single' to handle the 'image' field from our form
router.post('/', upload.single('image'), createProduct);

module.exports = router;