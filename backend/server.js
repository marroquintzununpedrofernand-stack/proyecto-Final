const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');

const app = express();
app.use(cors({
  origin: 'http://127.0.0.1:15500',  // Ajustado al puerto de tu frontend
  credentials: true
}));
app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);

const PORT = 15500;  // Ajustado al puerto de tu frontend
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));