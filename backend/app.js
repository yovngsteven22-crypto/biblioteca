const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const pool = require("./src/config/db");

// Importar rutas
const prestamoRoutes = require("./src/routes/PrestamoRoutes");
const usuarioRoutes = require("./src/routes/UsuarioRoutes");
const authController = require("./src/controllers/authController");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Función para crear el usuario Administrador automáticamente al arrancar
const crearAdminPrincipal = async () => {
  try {
    const [existente] = await pool.query(
      "SELECT * FROM usuarios WHERE correo = ?", 
      ["yovngsteven@gmail.com"]
    );

    if (existente.length === 0) {
      const hashedPassword = await bcrypt.hash("root", 10);
      await pool.query(
        `INSERT INTO usuarios (nombre, correo, password, telefono, rol) 
         VALUES (?, ?, ?, ?, ?)`,
        ["Steven Hernandez", "yovngsteven@gmail.com", hashedPassword, null, "Administrador"]
      );
      console.log("✅ Usuario Administrador (Steven Hernandez) listo.");
    }
  } catch (error) {
    console.error("Error al inicializar admin:", error.message);
  }
};

// Endpoints
app.post("/api/auth/login", authController.login);
app.use("/api/prestamos", prestamoRoutes);
app.use("/api/usuarios", usuarioRoutes);

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${PORT}`);
  await crearAdminPrincipal();
});