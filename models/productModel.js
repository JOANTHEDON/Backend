const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
        },
        description: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        category: {
            type: String,
            required: true,
            enum: ['Necklaces', 'Rings', 'Earrings', 'Bangles', 'Bracelets'],
        },
        images: [
            {
                type: String,
                required: true,
            },
        ],
        material: {
            type: String,
        },
        weight: {
            type: String,
        },
        stock: {
            type: Number,
            required: true,
            default: 0,
        },
        rating: {
            type: Number,
            default: 0,
        },
        reviews: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Review',
            },
        ],
        tryOnImage: {
            type: String,
        },
        tryOnImageLeft: {
            type: String,
        },
        tryOnImageRight: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

module.exports = mongoose.model('Product', productSchema);
