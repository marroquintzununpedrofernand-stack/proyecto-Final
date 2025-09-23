const { Pool } = require('pg');
const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'productos_db',
  password: '12345678', // Asegúrate de que esto sea una cadena válida
  port: 5432,
});

module.exports = pool;