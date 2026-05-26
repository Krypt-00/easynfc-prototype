const express = require('express');
const router = express.Router();
const asistenciaController = require('../controllers/asistenciaController');

// Ruta para registrar asistencia
router.post('/registrar-asistencia', asistenciaController.registrarAsistencia);

module.exports = router;

