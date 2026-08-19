const express = require("express");
const cors = require("cors");
require("dotenv").config();

const usuarioRoutes = require("./routes/usuarioRoutes");
const libroRoutes = require("./routes/libroRoutes");
const prestamoRoutes = require("./routes/prestamoRoutes");

const app = express();

const PORT = process.env.PORT || 3000;

// -------------------------
// MIDDLEWARES
// -------------------------

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// -------------------------
// RUTA DE PRUEBA
// -------------------------

app.get("/", (req, res) => {
    res.json({
        mensaje: "API de Biblioteca funcionando correctamente"
    });
});

// -------------------------
// RUTAS
// -------------------------

app.use("/api/usuarios", usuarioRoutes);
app.use("/api/libros", libroRoutes);
app.use("/api/prestamos", prestamoRoutes);

// -------------------------
// MANEJO DE RUTAS NO EXISTENTES
// -------------------------

app.use((req, res) => {
    res.status(404).json({
        mensaje: "Ruta no encontrada"
    });
});

// -------------------------
// INICIAR SERVIDOR
// -------------------------

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
