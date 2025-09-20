const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    reviewSchema: {
        type: String,
        required: [true, 'Reviewer name is required'],
        trim: true,
    },
    rating: {
        type: Number,
        required: [true, 'Rating is required'],
        min: [1, 'Rating must be at least 1'],
        max: [5, 'Rating must be at most 5'],
    },
    comment: {
        type: String,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: [true, 'Product reference is required'],
    }
}, {timestamps: true});

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        enum: ['electronics', 'fashion', 'home', 'books'],
    },
    price: {
        type: Number,
        required: [true, ' Price must be at least 1 INR'],
    },
    inStock: {
        type: Boolean,
        default: true,
    },
    releaseDate: {
        type: Date,
    },
    review: [ {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review',
    }
    ],
}, {timestamps: true});
const Product = mongoose.models('product', productSchema);
const Review = mongoose.models('review', reviewSchema);

module.exports = { Product, Review };