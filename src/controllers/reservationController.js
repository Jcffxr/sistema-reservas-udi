const Reservation = require('../models/Reservation');

// Crear Reserva (Docente)
exports.createReservation = async (req, res) => {
    try {
        const { recurso, fechaInicio, fechaFin, proposito } = req.body;
        
        // Validar fechas básicas
        if (new Date(fechaInicio) >= new Date(fechaFin)) {
            return res.status(400).json({ msg: 'La fecha fin debe ser mayor a la de inicio' });
        }

        // Validar Solapamiento (Solo si ya hay aprobadas) 
        // Buscamos reservas APROBADAS que choquen con este rango
        const solapamiento = await Reservation.findOne({
            recurso,
            estado: 'APROBADA',
            $or: [
                { fechaInicio: { $lt: fechaFin, $gte: fechaInicio } },
                { fechaFin: { $gt: fechaInicio, $lte: fechaFin } }
            ]
        });

        if (solapamiento) {
            return res.status(400).json({ msg: 'El recurso ya está reservado en ese horario' });
        }

        const reserva = await Reservation.create({
            usuario: req.user.id,
            recurso,
            fechaInicio,
            fechaFin,
            proposito,
            estado: 'PENDIENTE' // Siempre nace pendiente [cite: 69]
        });

        res.status(201).json(reserva);
    } catch (error) {
        res.status(500).json({ msg: 'Error creando reserva', error: error.message });
    }
};

// Listar Reservas
exports.getReservations = async (req, res) => {
    try {
        let query = {};
        // Docente ve solo las suyas [cite: 71]
        if (req.user.rol === 'docente') {
            query.usuario = req.user.id;
        }
        // Gestor/Admin ven todas (se pueden añadir filtros por estado)

        const reservas = await Reservation.find(query)
            .populate('usuario', 'nombre email')
            .populate('recurso', 'nombre tipo')
            .sort({ fechaInicio: 1 });
            
        res.json(reservas);
    } catch (error) {
        res.status(500).json({ msg: 'Error obteniendo reservas' });
    }
};

// Gestionar Reserva (Aprobar/Rechazar) - Solo Gestor [cite: 70]
exports.updateReservationStatus = async (req, res) => {
    try {
        const { estado } = req.body; // APROBADA o RECHAZADA
        const reserva = await Reservation.findById(req.params.id);

        if (!reserva) return res.status(404).json({ msg: 'Reserva no encontrada' });

        // Si se va a aprobar, validar solapamiento DE NUEVO (por seguridad)
        if (estado === 'APROBADA') {
             const solapamiento = await Reservation.findOne({
                recurso: reserva.recurso,
                estado: 'APROBADA',
                _id: { $ne: reserva._id }, // Excluir la actual
                $or: [
                    { fechaInicio: { $lt: reserva.fechaFin, $gte: reserva.fechaInicio } },
                    { fechaFin: { $gt: reserva.fechaInicio, $lte: reserva.fechaFin } }
                ]
            });
            if (solapamiento) {
                return res.status(400).json({ msg: 'Conflicto: Ya existe otra reserva aprobada en ese horario' });
            }
        }

        reserva.estado = estado;
        await reserva.save();
        res.json(reserva);
    } catch (error) {
        res.status(500).json({ msg: 'Error actualizando estado' });
    }
};