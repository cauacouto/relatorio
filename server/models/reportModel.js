const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
    motorista: {
        type: String,
        required: tru
    },
    placa: {
        type: String,
        required: true
    },
    firma: {
        type: String,
        required: true
    },
    entrada: {
        type: Date,
        required: true
    },
    saida: {
        type: Date,
        required: true
    }
});

const Report = mongoose.model('Report', reportSchema);

module.exports = Report;