const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
    usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    recurso: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Resource',
        required: true
    },
    fechaInicio: {
        type: Date,
        required: true
    },
    fechaFin: {
        type: Date,
        required: true
    },
    proposito: { // [cite: 66]
        type: String,
        required: true
    },
    estado: {
        type: String,
        enum: ['PENDIENTE', 'APROBADA', 'RECHAZADA', 'FINALIZADA'],
        default: 'PENDIENTE' // [cite: 67]
    },
    motivoRechazo: String
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);