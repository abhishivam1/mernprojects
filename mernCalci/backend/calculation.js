const mongoose = require('mongoose');

const CalculationSchema = new mongoose.Schema({
    num1: Number,
    num2: Number,
    operator: String,
    result: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Calculation', CalculationSchema);
