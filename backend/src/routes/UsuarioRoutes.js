const express = require("express");

const {
    obtenerUsuarios,
    obtenerUsuario,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
} = require("../controllers/UsuarioController");

const router = express.Router();

router.get("/", obtenerUsuarios);

router.get("/:id", obtenerUsuario);

router.post("/", crearUsuario);

router.put("/:id", actualizarUsuario);

router.delete("/:id", eliminarUsuario);

module.exports = router;
