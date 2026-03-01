const Product = require('../models/product');

// Get all products
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new product
exports.createProduct = async (req, res) => {
    try {
        const productData = {
            name: req.body.name,
            category: req.body.category,
            price: req.body.price,
            description: req.body.description,
            // If a file was uploaded, save the filename/URL
            image: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : req.body.image
        };

        const product = await Product.create(productData);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};