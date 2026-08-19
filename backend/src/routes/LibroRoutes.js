const express = require("express");

const {
    obtenerLibros,
    obtenerLibro,
    crearLibro,
    actualizarLibro,
    eliminarLibro
} = require("../controllers/LibroController");

const router = express.Router();

router.get("/", obtenerLibros);

router.get("/:id", obtenerLibro);

router.post("/", crearLibro);

router.put("/:id", actualizarLibro);

router.delete("/:id", eliminarLibro);

module.exports = router;
