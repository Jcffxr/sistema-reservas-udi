const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const connectDB = require('./config/db');
require('dotenv').config();


// Conectar DB
connectDB();

const app = express();

// Middlewares
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Rutas
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/resources', require('./routes/resourceRoutes')); // [cite: 83]
app.use('/api/reservations', require('./routes/reservationRoutes')); // [cite: 87]
app.use('/api/users', require('./routes/userRoutes'));


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor UDI corriendo en puerto ${PORT} 🚀`));