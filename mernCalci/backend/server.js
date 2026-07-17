const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const Calculation = require('./Calculation');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mernCalc')
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

app.post('/api/calculate', async (req, res) => {
    const { a, b, op } = req.body;
    let result = 0;

    if (op === 'add') result = a + b;
    else if (op === 'subtract') result = a - b;
    else if (op === 'multiply') result = a * b;
    else if (op === 'divide') {
        result = b === 0 ? 'Cannot divide by zero!' : a / b;
    }

    try {
        const newCalc = new Calculation({ num1: a, num2: b, operator: op, result: String(result) });
        await newCalc.save();
        res.json({ result });
    } catch (error) {
        res.status(500).json({ error: 'Database failed' });
    }
});

app.get('/api/history', async (req, res) => {
    const history = await Calculation.find().sort({ createdAt: -1 }).limit(10);
    res.json(history);
});

app.listen(5000, () => console.log('Server running on port 5000'));
