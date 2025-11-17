const express = require('express');
const router = express.Router();
const { getUsers, createUser, updateUser } = require('../controllers/userController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect);
router.use(authorize('admin')); // Todo aquí es solo para ADMIN

router.get('/', getUsers);
router.post('/', createUser);
router.patch('/:id', updateUser);

module.exports = router;
