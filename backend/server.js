const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const path = require('path');

const app = express();
app.use(cors({
  origin: 'http://127.0.0.1:3000',
  credentials: true
}));
app.use(bodyParser.json());

// Sirve archivos estáticos desde la carpeta frontend
app.use(express.static(path.join(__dirname, '../frontend')));

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));