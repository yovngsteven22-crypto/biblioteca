const pool = require('../config/db');
const bcrypt = require('bcrypt');

// Roles permitidos en el sistema
const ROLES_VALIDOS = ['Administrador', 'Bibliotecario', 'Estudiante'];

// GET - Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
    try {
        const [usuarios] = await pool.query(
            'SELECT id_usuario, nombre, correo, telefono, rol FROM usuarios ORDER BY id_usuario DESC'
        );
        res.json(usuarios);
    } catch (error) {
        console.error('Error al obtener usuarios:', error);
        res.status(500).json({ mensaje: 'Error al obtener los usuarios' });
    }
};

// GET - Obtener usuario por ID
const obtenerUsuario = async (req, res) => {
    try {
        const [usuarios] = await pool.query(
            'SELECT id_usuario, nombre, correo, telefono, rol FROM usuarios WHERE id_usuario = ?',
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

// POST - Crear un nuevo usuario (con contraseña encriptada y rol de Estudiante por defecto)
const crearUsuario = async (req, res) => {
    try {
        const {
            nombre,
            correo,
            password,
            telefono,
            rol
        } = req.body;

        if (!nombre || !correo || !password) {
            return res.status(400).json({
                mensaje: "Nombre, correo y contraseña son obligatorios"
            });
        }

        // Por defecto asigna 'Estudiante' si no se especifica un rol
        const rolFinal = ROLES_VALIDOS.includes(rol) ? rol : 'Estudiante';

        // Encriptar contraseña
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const [resultado] = await pool.query(
            `INSERT INTO usuarios
            (nombre, correo, password, telefono, rol)
            VALUES (?, ?, ?, ?, ?)`,
            [
                nombre,
                correo,
                hashedPassword,
                telefono || null,
                rolFinal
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

// PUT - Actualizar usuario existente
const actualizarUsuario = async (req, res) => {
    try {
        const { nombre, correo, password, telefono, rol } = req.body;

        // Validar rol recibido o asignar 'Bibliotecario' por defecto
        const rolFinal = ROLES_VALIDOS.includes(rol) ? rol : 'Bibliotecario';

        // Si envían una nueva contraseña, la encriptamos; si no, mantenemos la anterior
        if (password && password.trim() !== "") {
            const saltRounds = 10;
            const hashedPassword = await bcrypt.hash(password, saltRounds);

            const [resultado] = await pool.query(
                `UPDATE usuarios
                 SET nombre = ?, correo = ?, password = ?, telefono = ?, rol = ?
                 WHERE id_usuario = ?`,
                [nombre, correo, hashedPassword, telefono || null, rolFinal, req.params.id]
            );

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }
        } else {
            // Actualizar sin tocar la contraseña
            const [resultado] = await pool.query(
                `UPDATE usuarios
                 SET nombre = ?, correo = ?, telefono = ?, rol = ?
                 WHERE id_usuario = ?`,
                [nombre, correo, telefono || null, rolFinal, req.params.id]
            );

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensaje: 'Usuario no encontrado' });
            }
        }

        res.json({ mensaje: 'Usuario actualizado correctamente' });
    } catch (error) {
        console.error('Error al actualizar usuario:', error);
        res.status(500).json({ mensaje: 'Error al actualizar el usuario' });
    }
};

// DELETE - Eliminar usuario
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