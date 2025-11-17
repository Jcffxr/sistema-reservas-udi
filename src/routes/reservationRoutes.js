const express = require('express');
const router = express.Router();
const { createReservation, getReservations, updateReservationStatus } = require('../controllers/reservationController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);

router.get('/', getReservations); // [cite: 88]
router.post('/', authorize('docente'), createReservation); // Solo docente reserva [cite: 43]
router.patch('/:id', authorize('gestor', 'admin'), updateReservationStatus); // Gestor aprueba [cite: 40]

module.exports = router;
