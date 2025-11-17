const Resource = require('../models/Resource');

// GET: Listar todos (Público para usuarios autenticados)
exports.getResources = async (req, res) => {
    try {
        const resources = await Resource.find();
        res.json(resources);
    } catch (error) {
        res.status(500).json({ msg: 'Error obteniendo recursos' });
    }
};

// POST: Crear Recurso (Solo Gestor/Admin)
exports.createResource = async (req, res) => {
    try {
        const resource = await Resource.create(req.body);
        res.status(201).json(resource);
    } catch (error) {
        res.status(500).json({ msg: 'Error creando recurso' });
    }
};

// PATCH: Actualizar Recurso (Solo Gestor/Admin)
exports.updateResource = async (req, res) => {
    try {
        const resource = await Resource.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(resource);
    } catch (error) {
        res.status(500).json({ msg: 'Error actualizando recurso' });
    }
};