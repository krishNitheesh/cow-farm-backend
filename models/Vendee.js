const mongoose = require('mongoose');

const vendeeSchema = new mongoose.Schema({
    name: { type: String, required: true },
    rate: { type: Number, required: true }, // Rate per liter
    contact: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Vendee', vendeeSchema);
