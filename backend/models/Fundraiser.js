const mongoose = require('mongoose');

const FundraiserSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description: {
        type: String,
        required: true,
    },
    targetAmount: {
        type: Number,
        required: true,
    },
    collectedAmount: {
        type: Number,
        default: 0,
    },
    category: {
        type: String,
        required: true,
        enum: ['Education', 'Health', 'Disaster Relief', 'Emergency Aid', 'Other'],
    },
    image: {
        type: String, // URL to image
        required: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    status: {
        type: String,
        enum: ['active', 'completed', 'cancelled'],
        default: 'active',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

module.exports = mongoose.model('Fundraiser', FundraiserSchema);
