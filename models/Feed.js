const mongoose = require('mongoose');

const feedSchema = new mongoose.Schema({
    feedType: { type: String, required: true },
    quantity: { type: Number, required: true }, // in kg
    cost: { type: Number, required: true },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Feed', feedSchema);
