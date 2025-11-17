const User = require('../models/User');

// GET /api/users - Listar todos
exports.getUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener usuarios' });
    }
};

// POST /api/users - Crear Usuario (Admin)
exports.createUser = async (req, res) => {
    try {
        const { nombre, email, password, rol } = req.body;
        const userExists = await User.findOne({ email });
        
        if (userExists) return res.status(400).json({ msg: 'El usuario ya existe' });

        const user = await User.create({ nombre, email, password, rol });
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ msg: 'Error al crear usuario' });
    }
};

// PATCH /api/users/:id - Activar/Desactivar o cambiar rol
exports.updateUser = async (req, res) => {
    try {
        const { activo, rol } = req.body;
        const user = await User.findById(req.params.id);

        if (!user) return res.status(404).json({ msg: 'Usuario no encontrado' });

        if (typeof activo !== 'undefined') user.activo = activo;
        if (rol) user.rol = rol;

        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ msg: 'Error al actualizar usuario' });
    }
};