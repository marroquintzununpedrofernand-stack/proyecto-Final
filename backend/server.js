const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();
app.use(cors());  // Para permitir fetch desde frontend
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

const PORT = 15500;  // Cambia a 15500 si lo necesitas
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));