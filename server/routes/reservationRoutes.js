const express = require('express');
const router = express.Router();
const { createReservation, getMyReservations, getAllReservations, getRoomReservations, deleteReservation, updateReservation } = require('../controllers/reservationController');
const { protect, admin } = require('../middleware/authMiddleware');

router.route('/').post(protect, createReservation).get(protect, admin, getAllReservations);
router.route('/:id').delete(protect, deleteReservation).put(protect, admin, updateReservation);
router.get('/my', protect, getMyReservations);
router.get('/room/:roomId', protect, getRoomReservations);

module.exports = router;