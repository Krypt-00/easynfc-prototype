const express = require('express');
const cors = require('cors');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const asistenciaRoutes = require('./routes/asistenciaRoutes');
const { registrarAsistencia } = require('./controllers/asistenciaController');



const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Leer JSON del body

// Servir archivos frontend (por ejemplo: index.html, script.js, etc.)
app.use(express.static(path.join(__dirname, '../frontend/public')));


// Rutas API
app.use('/api', authRoutes);
app.use('/api', registrarAsistencia);
app.use('/api', asistenciaRoutes);


// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
