const express = require("express");
const router = express.Router();
const {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario
} = require("../controllers/UsuarioController");

const { verificarToken, soloAdmin } = require("../../middleware/authMiddleware");

// Todos los endpoints requieren estar autenticado
router.use(verificarToken);

// Ver la lista de usuarios (Accesible por Admin y Bibliotecario)
router.get("/", obtenerUsuarios);
router.get("/:id", obtenerUsuario);

// Crear, Modificar y Eliminar bibliotecarios (RESTRINGIDO SOLO AL ADMIN)
router.post("/", soloAdmin, crearUsuario);
router.put("/:id", soloAdmin, actualizarUsuario);
router.delete("/:id", soloAdmin, eliminarUsuario);

module.exports = router;