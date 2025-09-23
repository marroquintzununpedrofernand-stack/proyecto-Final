const bcrypt = require('bcryptjs');
const password = '12345678'; // La contraseña que usas en el login
const saltRounds = 10;
bcrypt.hash(password, saltRounds, (err, hash) => {
  if (err) throw err;
  console.log('Hash:', hash);
});