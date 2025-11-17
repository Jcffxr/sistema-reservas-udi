const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Verificar Token
exports.protect = async (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Buscar usuario y verificar si está activo [cite: 49]
            const user = await User.findById(decoded.id).select('-password');
            
            if (!user) return res.status(401).json({ msg: 'Usuario no encontrado' });
            if (!user.activo) return res.status(403).json({ msg: 'Usuario inactivo. Contacte al administrador.' });

            req.user = user;
            next();
        } catch (error) {
            res.status(401).json({ msg: 'Token no válido' });
        }
    } else {
        res.status(401).json({ msg: 'No autorizado, falta token' });
    }
};

// Verificar Rol (Admite múltiples roles)
exports.authorize = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.user.rol)) {
            return res.status(403).json({ 
                msg: `Rol ${req.user.rol} no autorizado para esta acción` 
            });
        }
        next();
    };
};