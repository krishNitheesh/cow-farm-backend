const express = require('express');
const router = express.Router();
const Medicine = require('../models/Medicine');
const Transaction = require('../models/Transaction');

router.get('/', async (req, res) => {
    try {
        const records = await Medicine.find().populate('cow').sort({ date: -1 });
        res.json(records);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const record = new Medicine(req.body);
    try {
        const newRecord = await record.save();

        // Automatically add an expense transaction
        const transaction = new Transaction({
            type: 'expense',
            amount: newRecord.cost,
            category: 'medicine',
            date: newRecord.date
        });
        await transaction.save();

        res.status(201).json(newRecord);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Medicine.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
