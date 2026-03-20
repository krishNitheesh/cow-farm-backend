require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Simple request logger
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
    next();
});

// Routes
const cowRoutes = require('./routes/cows');
const milkRoutes = require('./routes/milk');
const feedRoutes = require('./routes/feed');
const healthRoutes = require('./routes/health');
const transactionRoutes = require('./routes/transactions');
const vendeeRoutes = require('./routes/vendees');

app.use('/api/cows', cowRoutes);
app.use('/api/milk', milkRoutes);
app.use('/api/feed', feedRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/vendees', vendeeRoutes);

// Dashboard stats route
app.get('/api/dashboard', async (req, res) => {
    try {
        const Cow = require('./models/Cow');
        const MilkEntry = require('./models/MilkEntry');
        const Transaction = require('./models/Transaction');

        const totalCows = await Cow.countDocuments();

        // Get today's milk
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const todayMilkEntries = await MilkEntry.find({ date: { $gte: today } });
        const milkProducedToday = todayMilkEntries.reduce((acc, entry) => acc + entry.quantity, 0);

        // Calculate Wallet Balance
        const transactions = await Transaction.find();
        let walletBalance = 0;
        let totalExpenses = 0;

        transactions.forEach(t => {
            if (t.type === 'income') {
                walletBalance += t.amount;
            } else {
                walletBalance -= t.amount;
                totalExpenses += t.amount;
            }
        });

        res.json({
            totalCows,
            milkProducedToday,
            totalExpenses,
            walletBalance
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Database connection
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smartdairymanager')
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, '0.0.0.0', () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => console.error('MongoDB connection error:', err));
