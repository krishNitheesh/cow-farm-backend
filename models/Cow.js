const mongoose = require('mongoose');

const cowSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    calvedCount: { type: Number, default: 0 },
    isPregnant: { type: Boolean, default: false },
    matingDate: { type: Date },
    cost: { type: Number, required: true },
    healthStatus: { type: String, default: 'Healthy' },
    buyingDate: { type: Date }, // optional buying date
    imageUrl: { type: String } // optional image URL for cow
}, { timestamps: true });

// We remove previously unique indexes if they exist to prevent errors matching old schema
cowSchema.clearIndexes();

module.exports = mongoose.model('Cow', cowSchema);
