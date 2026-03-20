const express = require('express');
const router = express.Router();
const MedicalRecord = require('../models/MedicalRecord');
const Transaction = require('../models/Transaction');

router.get('/', async (req, res) => {
    try {
        const records = await MedicalRecord.find().populate('cow').sort({ date: -1 });
        res.json(records);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const record = new MedicalRecord(req.body);
    try {
        const newRecord = await record.save();

        // Add expense transaction for medicine cost
        const transaction = new Transaction({
            type: 'expense',
            amount: newRecord.cost,
            category: 'Medicine',
            date: newRecord.date,
            description: `Health Treatment for ${newRecord.cow}: ${newRecord.diseaseName}`
        });
        await transaction.save();

        res.status(201).json(newRecord);
    } catch (err) {
        console.error('HEALTH POST ERROR:', err);
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const updated = await MedicalRecord.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await MedicalRecord.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted record' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
