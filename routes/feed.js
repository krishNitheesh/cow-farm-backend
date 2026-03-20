const express = require('express');
const router = express.Router();
const Feed = require('../models/Feed');
const Transaction = require('../models/Transaction');

router.get('/', async (req, res) => {
    try {
        const feeds = await Feed.find().sort({ date: -1 });
        res.json(feeds);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', async (req, res) => {
    const feed = new Feed(req.body);
    try {
        const newFeed = await feed.save();

        // Automatically add an expense transaction
        const transaction = new Transaction({
            type: 'expense',
            amount: newFeed.cost,
            category: 'feed',
            date: newFeed.date
        });
        await transaction.save();

        res.status(201).json(newFeed);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        await Feed.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted feed' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
