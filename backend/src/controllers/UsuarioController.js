const pool = require('../config/db');

const obtenerUsuarios = async (req, res) => {
    try {
        const [usuarios] = await pool.query(
            'SELECT * FROM usuarios ORDER BY id_usuario DESC'
        );
        res.json(usuarios);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ mensaje: 'Error al obtener los usuarios' });
    }
};

const obtenerUsuario = async (req, res) => {
    try {
        const [usuarios] = await pool.query(
            'SELECT * FROM usuarios WHERE id_usuario = ?',
            [req.params.id]
        );

        if (usuarios.length === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json(usuarios[0]);
    } catch (error) {
        console.error('Error al obtener usuario:', error);
        res.status(500).json({ mensaje: 'Error al obtener el usuario' });
    }
};

const crearUsuario = async (req, res) => {
    try {
        const {
            nombre,
            correo,
            telefono
        } = req.body;

        if (!nombre || !correo) {
            return res.status(400).json({
                mensaje: "Nombre y correo son obligatorios"
            });
        }

        const [resultado] = await pool.query(
            `INSERT INTO usuarios
            (nombre, correo, telefono)
            VALUES (?, ?, ?)`,
            [
                nombre,
                correo,
                telefono
            ]
        );

        res.status(201).json({
            mensaje: "Usuario creado correctamente",
            id_usuario: resultado.insertId
        });

    } catch (error) {
        console.error("Error al crear usuario:", error);

        res.status(500).json({
            mensaje: "Error al crear el usuario"
        });
    }
};

const actualizarUsuario = async (req, res) => {
    try {
        const { nombre, correo, telefono } = req.body;
        const [resultado] = await pool.query(
            `UPDATE usuarios
             SET nombre = ?, correo = ?, telefono = ?
             WHERE id_usuario = ?`,
            [nombre, correo, telefono, req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json({ mensaje: 'Usuario actualizado correctamente' });
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({ mensaje: 'Error al actualizar el usuario' });
    }
};

const eliminarUsuario = async (req, res) => {
    try {
        const [resultado] = await pool.query(
            'DELETE FROM usuarios WHERE id_usuario = ?',
            [req.params.id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ mensaje: 'Usuario no encontrado' });
        }

        res.json({ mensaje: 'Usuario eliminado correctamente' });
    } catch (error) {
        console.error('Error al eliminar usuario:', error);
        res.status(500).json({ mensaje: 'Error al eliminar el usuario' });
    }
};

module.exports = {
    obtenerUsuarios,
    obtenerUsuario,
    crearUsuario,
    actualizarUsuario,
    eliminarUsuario
};