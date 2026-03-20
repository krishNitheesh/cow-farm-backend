const mongoose = require('mongoose');

const medicalRecordSchema = new mongoose.Schema({
    cow: { type: mongoose.Schema.Types.ObjectId, ref: 'Cow', required: true },
    diseaseName: { type: String, required: true },
    medicines: [
        {
            name: { type: String, required: true },
            photo: { type: String }, // Base64 or URL
            description: { type: String }
        }
    ],
    cost: { type: Number, required: true },
    doctorVisitDate: { type: Date },
    matingNotes: { type: String },
    status: { type: String, enum: ['Under Treatment', 'Recovered', 'Chronic'], default: 'Under Treatment' },
    date: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('MedicalRecord', medicalRecordSchema);
