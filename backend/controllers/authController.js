const db = require('../db');
const bcrypt = require('bcrypt');

exports.loginUser = (req, res) => {
    const { nfc, password } = req.body;

    if (!nfc || !password) {
        return res.status(400).json({ message: 'Campos incompletos' });
    }

    // Buscar el alumno por ID_nfc
    const sql = 'SELECT * FROM alumno WHERE ID_nfc = ?';
    db.query(sql, [nfc], async (err, results) => {
        if (err) {
            console.error('Error al buscar en la BD:', err);
            return res.status(500).json({ message: 'Error del servidor' });
        }

        if (results.length === 0) {
            return res.status(401).json({ message: 'Usuario no encontrado' });
        }

        const user = results[0];

        // Verificar contraseña con bcrypt
        const passwordMatch = await bcrypt.compare(password, user.password);

        if (!passwordMatch) {
            return res.status(401).json({ message: 'Contraseña incorrecta' });
        }

        // Si llega hasta aquí, está autenticado
        return res.status(200).json({ message: 'Login exitoso' });
    });
};
