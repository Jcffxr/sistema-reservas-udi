const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true,
        trim: true
    },
    tipo: {
        type: String,
        enum: ['SALA', 'EQUIPO'], // [cite: 53]
        required: true
    },
    capacidad: {
        type: Number, // Requerido si es sala [cite: 54]
        default: 0
    },
    estado: {
        type: String,
        enum: ['DISPONIBLE', 'FUERA_DE_SERVICIO'], // [cite: 55]
        default: 'DISPONIBLE'
    },
    descripcion: String,
    fechaCreacion: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resource', resourceSchema);