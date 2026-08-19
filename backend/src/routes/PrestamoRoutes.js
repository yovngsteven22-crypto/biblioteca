const express = require("express");

const {
    obtenerPrestamos,
    obtenerPrestamo,
    crearPrestamo,
    actualizarPrestamo,
    eliminarPrestamo
} = require("../controllers/PrestamoController");

const router = express.Router();

router.get("/", obtenerPrestamos);

router.get("/:id", obtenerPrestamo);

router.post("/", crearPrestamo);

router.put("/:id", actualizarPrestamo);

router.delete("/:id", eliminarPrestamo);

module.exports = router;
