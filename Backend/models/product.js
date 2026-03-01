const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, "please enter product name"],
        trim: true,
        maxlength: [100, "product name cannot exceed 100 characters"]
    },
    category: {
        type: String,
        required: [true, "Please select a category"],
        enum: ["Rings", "Necklaces", "Bracelets", "Earrings"]
    },
    price: {
        type: Number,
        required: [true, "Please enter price"]
    },
    image: {
        type: String,
        required: [true, "Please provide image URL"]
    },
    description: {
        type: String,
        required: [true, "Please enter description"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Product', productSchema);
