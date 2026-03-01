const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const fs = require('fs');
const path = require('path');
require("dotenv").config()

// Ensure uploads directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static('uploads')) // Make the uploads folder public

// Routes
app.get("/", (req, res) => {
    res.send("Tarmeya Jewelry Backend API is running...")
})

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Database Connection
const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/jwellery"

mongoose.connect(mongoURI)
    .then(() => console.log("✅ Connected to MongoDB"))
    .catch((err) => console.error("❌ MongoDB Connection Error:", err))

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`)
})
