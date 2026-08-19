const express = require('express');
const cors = require('cors');
require('dotenv').config();

const usuarioRoutes = require('./src/routes/UsuarioRoutes');
const libroRoutes = require('./src/routes/LibroRoutes');
const prestamoRoutes = require('./src/routes/PrestamoRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ mensaje: 'API de Biblioteca funcionando correctamente' });
});

app.use('/api/usuarios', usuarioRoutes);
app.use('/api/libros', libroRoutes);
app.use('/api/prestamos', prestamoRoutes);

app.use((req, res) => {
  res.status(404).json({ mensaje: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});