const express = require('express');
const router = express.Router();
const { getRooms, createRoom, updateRoom } = require('../controllers/roomController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getRooms);
router.post('/', protect, admin, createRoom);
router.put('/:id', protect, admin, updateRoom);

module.exports = router;