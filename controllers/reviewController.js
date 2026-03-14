const Review = require('../models/reviewModel');
const Product = require('../models/productModel');

// @desc    Create a product review
// @route   POST /api/reviews
// @access  Private
const createReview = async (req, res) => {
    try {
        const { productId, rating, comment } = req.body;

        const review = new Review({
            productId,
            userId: req.user._id,
            rating,
            comment,
        });

        const createdReview = await review.save();

        // Add review to product
        const product = await Product.findById(productId);
        if (product) {
            product.reviews.push(createdReview._id);
            
            // Re-calculate average rating
            const productReviews = await Review.find({ productId });
            const totalRating = productReviews.reduce((acc, item) => item.rating + acc, 0);
            product.rating = totalRating / productReviews.length;

            await product.save();
        }

        res.status(201).json(createdReview);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get reviews for a product
// @route   GET /api/reviews/:productId
// @access  Public
const getProductReviews = async (req, res) => {
    try {
        const reviews = await Review.find({ productId: req.params.productId }).populate('userId', 'name');
        res.json(reviews);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createReview,
    getProductReviews,
};
