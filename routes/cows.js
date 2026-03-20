const express = require('express');
const router = express.Router();
const Cow = require('../models/Cow');

// Get all cows
router.get('/', async (req, res) => {
    try {
        const cows = await Cow.find().sort({ createdAt: -1 });
        res.json(cows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Add a cow
router.post('/', async (req, res) => {
    const cow = new Cow(req.body);
    try {
        const newCow = await cow.save();
        res.status(201).json(newCow);
    } catch (err) {
        if (err.code === 11000) {
            // Drop index if old unique cowId index throws error since we changed schema
            await Cow.collection.dropIndex('cowId_1').catch(() => console.log("Index not found"));
            try {
                const retryCow = await cow.save();
                return res.status(201).json(retryCow);
            } catch (e) {
                return res.status(400).json({ message: e.message });
            }
        }
        res.status(400).json({ message: err.message });
    }
});

// Delete a cow
router.delete('/:id', async (req, res) => {
    try {
        await Cow.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted Cow' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const updatedCow = await Cow.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedCow);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
