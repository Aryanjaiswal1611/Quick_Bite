const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
    restaurantName: {
        type: String,
        required: true,
        trim: true,
    },
    branchName: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true,
    },
    password: {
        type: String,
        required: true,
    },
    isLoggedIn: {
        type: Boolean,
        default: false,
    },
    isActive: {
        type: Boolean,
        default: false,
    },
    // Restaurant pickup coordinates used to enforce the delivery radius.
    latitude: {
        type: Number,
        min: -90,
        max: 90,
        default: null,
    },
    longitude: {
        type: Number,
        min: -180,
        max: 180,
        default: null,
    },
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', restaurantSchema);
