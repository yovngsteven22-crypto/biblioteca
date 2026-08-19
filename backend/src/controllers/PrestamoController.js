const pool = require("../config/db");


// GET - Obtener préstamos
const obtenerPrestamos = async (req, res) => {
    try {
        const [prestamos] = await pool.query(`
            SELECT
                p.id_prestamo,
                p.id_usuario,
                p.id_libro,
                u.nombre AS nombre_usuario,
                l.titulo AS titulo_libro,
                p.fecha_prestamo,
                p.fecha_devolucion,
                p.estado
            FROM prestamos p
            INNER JOIN usuarios u
                ON p.id_usuario = u.id_usuario
            INNER JOIN libros l
                ON p.id_libro = l.id_libro
            ORDER BY p.id_prestamo DESC
        `);

        res.json(prestamos);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener los préstamos"
        });
    }
};


// GET - Obtener un préstamo
const obtenerPrestamo = async (req, res) => {
    try {
        const { id } = req.params;

        const [prestamos] = await pool.query(
            "SELECT * FROM prestamos WHERE id_prestamo = ?",
            [id]
        );

        if (prestamos.length === 0) {
            return res.status(404).json({
                mensaje: "Préstamo no encontrado"
            });
        }

        res.json(prestamos[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener el préstamo"
        });
    }
};


// POST - Crear préstamo
const crearPrestamo = async (req, res) => {
    try {
        const {
            id_usuario,
            id_libro,
            fecha_prestamo,
            fecha_devolucion,
            estado
        } = req.body;

        if (!id_usuario || !id_libro || !fecha_prestamo) {
            return res.status(400).json({
                mensaje: "Usuario y fecha de préstamo son obligatorios"
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO prestamos
            (id_usuario, id_libro, fecha_prestamo, fecha_devolucion, estado)
            VALUES (?, ?, ?, ?, ?)`,
            [
                id_usuario,
                id_libro,
                fecha_prestamo,
                fecha_devolucion || null,
                estado
            ]
        );

        res.status(201).json({
            mensaje: "Préstamo creado correctamente",
            id_prestamo: resultado.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear el préstamo"
        });
    }
};


// PUT - Actualizar préstamo
const actualizarPrestamo = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            id_usuario,
            id_libro,
            fecha_prestamo,
            fecha_devolucion,
            estado
        } = req.body;

        const [resultado] = await pool.query(
            `UPDATE prestamos
             SET id_usuario = ?,
                 id_libro = ?,
                 fecha_prestamo = ?,
                 fecha_devolucion = ?,
                 estado = ?
             WHERE id_prestamo = ?`,
            [
                id_usuario,
                id_libro,
                fecha_prestamo,
                fecha_devolucion || null,
                estado,
                id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Préstamo no encontrado"
            });
        }

        res.json({
            mensaje: "Préstamo actualizado correctamente"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al actualizar el préstamo"
        });
    }
};


// DELETE - Eliminar préstamo
const eliminarPrestamo = async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await pool.query(
            "DELETE FROM prestamos WHERE id_prestamo = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Préstamo no encontrado"
            });
        }

        res.json({
            mensaje: "Préstamo eliminado correctamente"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar el préstamo"
        });
    }
};


module.exports = {
    obtenerPrestamos,
    obtenerPrestamo,
    crearPrestamo,
    actualizarPrestamo,
    eliminarPrestamo
};
