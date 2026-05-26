const db = require('../db');

exports.registrarAsistencia = (req, res) => {
    const { nfc } = req.body;
    if (!nfc) return res.status(400).json({ message: 'Falta el código NFC' });

    const now = new Date();

    const fecha = now.toISOString().split('T')[0]; // YYYY-MM-DD
    const entrada = new Date(now.getTime() - 10 * 60000).toTimeString().split(' ')[0]; // hh:mm:ss -10 min
    const salida = new Date(now.getTime() + 10 * 60000).toTimeString().split(' ')[0]; // hh:mm:ss +10 min

    const sql = 'INSERT INTO asistencia (ID_nfc, fecha, hora_llegada, hora_salida) VALUES (?, ?, ?, ?)';
    db.query(sql, [nfc, fecha, entrada, salida], (err, result) => {
        if (err) {
            console.error('Error al registrar asistencia:', err);
            return res.status(500).json({ message: 'Error al registrar asistencia' });
        }
        res.status(200).json({ message: 'Asistencia registrada correctamente' });
    });
};



/*
// backend/controllers/asistenciaController.js
const db = require('../db');

exports.registrarAsistencia = (req, res) => {
  const { nfc } = req.body;

  if (!nfc) {
    return res.status(400).json({ message: 'Falta el ID_nfc' });
  }

  const fecha = new Date();
  const horaEntrada = new Date(fecha.getTime() - 10 * 60000);
  const horaSalida = new Date(fecha.getTime() + 10 * 60000);

  const formatTime = (d) => d.toTimeString().split(' ')[0]; // HH:MM:SS

  const sql = `
    INSERT INTO asistencia (ID_nfc, fecha, hora_entrada, hora_salida)
    VALUES (?, CURDATE(), ?, ?)
  `;

  db.query(sql, [nfc, formatTime(horaEntrada), formatTime(horaSalida)], (err, result) => {
    if (err) {
      console.error('Error al registrar asistencia:', err);
      return res.status(500).json({ message: 'Error al registrar asistencia' });
    }

    return res.status(200).json({ message: 'Asistencia registrada correctamente' });
  });
};
*/