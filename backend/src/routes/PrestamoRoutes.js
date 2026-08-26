const express = require("express");
const {
  obtenerPrestamos,
  obtenerPrestamo,
  crearPrestamo,
  actualizarPrestamo,
  eliminarPrestamo,
  obtenerEstadisticas, 
} = require("../controllers/PrestamoController");

const router = express.Router();


router.get("/estadisticas", obtenerEstadisticas);

router.get("/", obtenerPrestamos);
router.get("/:id", obtenerPrestamo);
router.post("/", crearPrestamo);
router.put("/:id", actualizarPrestamo);
router.delete("/:id", eliminarPrestamo);

module.exports = router;