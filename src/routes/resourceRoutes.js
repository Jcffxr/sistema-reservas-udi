const express = require('express');
const router = express.Router();
const { getResources, createResource, updateResource } = require('../controllers/resourceController');
const { protect, authorize } = require('../middlewares/authMiddleware');

router.use(protect); // Todos requieren login

router.get('/', getResources); // Docentes pueden ver [cite: 42]
router.post('/', authorize('admin', 'gestor'), createResource); // [cite: 57]
router.patch('/:id', authorize('admin', 'gestor'), updateResource);

module.exports = router;