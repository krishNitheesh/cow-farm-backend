const express = require('express');
const router = express.Router();
const MilkEntry = require('../models/MilkEntry');

router.get('/', async (req, res) => {
    try {
        const entries = await MilkEntry.find()
            .populate('cow')
            .populate('vendee')
            .sort({ date: -1 });
        res.json(entries);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const Transaction = require('../models/Transaction');
    const entry = new MilkEntry(req.body);
    try {
        const newEntry = await entry.save();

        // Add income transaction
        const transaction = new Transaction({
            type: 'income',
            amount: newEntry.totalPrice,
            category: 'Milk Sale',
            date: newEntry.date,
            description: `Sale to ${newEntry.vendee}`
        });
        await transaction.save();

        res.status(201).json(newEntry);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const oldEntry = await MilkEntry.findById(req.params.id);
        const updated = await MilkEntry.findByIdAndUpdate(req.params.id, req.body, { new: true });
        
        if (oldEntry) {
            const Transaction = require('../models/Transaction');
            const tx = await Transaction.findOne({
                type: 'income',
                category: 'Milk Sale',
                amount: oldEntry.totalPrice,
                description: `Sale to ${oldEntry.vendee}`,
                date: oldEntry.date
            });
            
            if (tx) {
                tx.amount = updated.totalPrice;
                tx.description = `Sale to ${updated.vendee}`;
                tx.date = updated.date;
                await tx.save();
            }
        }
        
        res.json(updated);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const entry = await MilkEntry.findById(req.params.id);
        if (entry) {
            const Transaction = require('../models/Transaction');
            // Try to delete the linked transaction in finance records
            await Transaction.findOneAndDelete({
                type: 'income',
                category: 'Milk Sale',
                amount: entry.totalPrice,
                description: `Sale to ${entry.vendee}`,
                date: entry.date
            });
            await MilkEntry.findByIdAndDelete(req.params.id);
        }
        res.json({ message: 'Deleted entry' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
