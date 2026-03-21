const mongoose = require('mongoose');

const milkEntrySchema = new mongoose.Schema({
    cow: { type: mongoose.Schema.Types.ObjectId, ref: 'Cow' },
    vendee: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendee', required: true },
    quantity: { type: Number, required: true }, // in liters
    rate: { type: Number, required: true }, // rate at time of sale
    totalPrice: { type: Number, required: true },
    date: { type: Date, default: Date.now },
    session: { type: String, enum: ['Morning', 'Evening'], default: 'Morning' }
}, { timestamps: true });

module.exports = mongoose.model('MilkEntry', milkEntrySchema);
