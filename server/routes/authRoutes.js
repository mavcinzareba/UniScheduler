const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe, getAllUsers, createUser, updateUser, deleteUser } = require('../controllers/authController');
const { protect, admin } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.route('/users')
    .get(protect, admin, getAllUsers)
    .post(protect, admin, createUser);
router.route('/users/:id')
    .put(protect, admin, updateUser)
    .delete(protect, admin, deleteUser);

module.exports = router;