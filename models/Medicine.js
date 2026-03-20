const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    cow: { type: mongoose.Schema.Types.ObjectId, ref: 'Cow', required: true },
    medicineName: { type: String, required: true },
    cost: { type: Number, required: true },
    notes: { type: String },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
