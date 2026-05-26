const bcrypt = require('bcrypt');

const plainPassword = '123456'; // Cambia esto por la contraseña que quieras cifrar
const saltRounds = 10;

bcrypt.hash(plainPassword, saltRounds, (err, hash) => {
  if (err) {
    console.error('Error al encriptar:', err);
  } else {
    console.log('Contraseña cifrada:', hash);
  }
});
