const pool = require("../config/db");


// GET - Obtener todos los libros
const obtenerLibros = async (req, res) => {
    try {
        const [libros] = await pool.query(
            "SELECT * FROM libros ORDER BY id_libro DESC"
        );

        res.json(libros);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener los libros"
        });
    }
};


// GET - Obtener un libro
const obtenerLibro = async (req, res) => {
    try {
        const { id } = req.params;

        const [libros] = await pool.query(
            "SELECT * FROM libros WHERE id_libro = ?",
            [id]
        );

        if (libros.length === 0) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json(libros[0]);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al obtener el libro"
        });
    }
};


// POST - Crear libro
const crearLibro = async (req, res) => {
    try {
        const {
            titulo,
            autor,
            categoria,
            anio,
            estado
        } = req.body;

        if (!titulo || !autor) {
            return res.status(400).json({
                mensaje: "Título y autor son obligatorios"
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO libros
            (titulo, autor, categoria, anio, estado)
            VALUES (?, ?, ?, ?, ?)`,
            [
                titulo,
                autor,
                categoria,
                anio,
                estado
            ]
        );

        res.status(201).json({
            mensaje: "Libro creado correctamente",
            id_libro: resultado.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al crear el libro"
        });
    }
};


// PUT - Actualizar libro
const actualizarLibro = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            titulo,
            autor,
            categoria,
            anio,
            estado
        } = req.body;

        const [resultado] = await pool.query(
            `UPDATE libros
             SET titulo = ?,
                 autor = ?,
                 categoria = ?,
                 anio = ?,
                 estado = ?
             WHERE id_libro = ?`,
            [
                titulo,
                autor,
                categoria,
                anio,
                estado,
                id
            ]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro actualizado correctamente"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al actualizar el libro"
        });
    }
};


// DELETE - Eliminar libro
const eliminarLibro = async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await pool.query(
            "DELETE FROM libros WHERE id_libro = ?",
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

        res.json({
            mensaje: "Libro eliminado correctamente"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensaje: "Error al eliminar el libro"
        });
    }
};


module.exports = {
    obtenerLibros,
    obtenerLibro,
    crearLibro,
    actualizarLibro,
    eliminarLibro
};
