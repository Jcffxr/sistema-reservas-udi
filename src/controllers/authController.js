const User = require('../models/User');
const jwt = require('jsonwebtoken');

const generarToken = (id, rol) => {
    return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRE });
};

// Login
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email });
        if (!user || !(await user.matchPassword(password))) {
            return res.status(401).json({ msg: 'Credenciales inválidas' });
        }
        if (!user.activo) {
            return res.status(403).json({ msg: 'Cuenta desactivada' });
        }

        res.json({
            token: generarToken(user._id, user.rol),
            user: { id: user._id, nombre: user.nombre, rol: user.rol }
        });
    } catch (error) {
        res.status(500).json({ msg: 'Error en servidor' });
    }
};

// Register (Inicial, para crear el primer Admin)
exports.register = async (req, res) => {
    const { nombre, email, password, rol } = req.body;
    try {
        const user = await User.create({ nombre, email, password, rol });
        res.status(201).json({
            token: generarToken(user._id, user.rol),
            user: { id: user._id, nombre: user.nombre, rol: user.rol }
        });
    } catch (error) {
        res.status(500).json({ msg: 'Error al registrar', error: error.message });
    }
};