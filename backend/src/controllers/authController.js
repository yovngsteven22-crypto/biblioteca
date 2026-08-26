const pool = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const SECRET_KEY = process.env.JWT_SECRET || "secreto_biblioteca";

const login = async (req, res) => {
  const { correo, password } = req.body;

  if (!correo || !password) {
    return res.status(400).json({ mensaje: "Correo y contraseña requeridos" });
  }

  try {
    const [usuarios] = await pool.query(
      "SELECT * FROM usuarios WHERE correo = ?", 
      [correo]
    );

    if (usuarios.length === 0) {
      return res.status(401).json({ mensaje: "Credenciales inválidas" });
    }

    const usuario = usuarios[0];

    // Validar que solo entren Admin o Bibliotecario
    if (usuario.rol !== "Administrador" && usuario.rol !== "Bibliotecario") {
      return res.status(403).json({ mensaje: "Acceso denegado: No tienes permisos de personal" });
    }

    // Comparar contraseña (soporta texto plano o bcrypt)
    let match = false;
    if (usuario.password.startsWith("$2b$") || usuario.password.startsWith("$2a$")) {
      match = await bcrypt.compare(password, usuario.password);
    } else {
      match = password === usuario.password;
    }

    if (!match) {
      return res.status(401).json({ mensaje: "Credenciales inválidas" });
    }

    const token = jwt.sign(
      { id_usuario: usuario.id_usuario, nombre: usuario.nombre, rol: usuario.rol },
      SECRET_KEY,
      { expiresIn: "8h" }
    );

    res.json({
      token,
      usuario: {
        id: usuario.id_usuario,
        nombre: usuario.nombre,
        correo: usuario.correo,
        rol: usuario.rol
      }
    });
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ mensaje: "Error al iniciar sesión" });
  }
};

module.exports = { login };