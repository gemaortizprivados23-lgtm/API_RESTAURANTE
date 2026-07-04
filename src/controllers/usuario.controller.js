import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
// =======================================
// CREAR USUARIO (ADMIN)
// =======================================
export const crearUsuario = async (req, res) => {

    try {

        const {
            nombre,
            correo,
            password,
            rol
        } = req.body;

        if (!nombre || !correo || !password || !rol) {

            return res.status(400).json({
                mensaje: "Todos los campos son obligatorios."
            });

        }

        const existe = await prisma.usuario.findUnique({

            where: {
                correo
            }

        });

        if (existe) {

            return res.status(400).json({
                mensaje: "El correo ya está registrado."
            });

        }

        const passwordHash = await bcrypt.hash(password, 10);

        const usuario = await prisma.usuario.create({

            data: {

                nombre,
                correo,
                password: passwordHash,
                rol

            },

            select: {

                id: true,
                nombre: true,
                correo: true,
                rol: true

            }

        });

        res.status(201).json({

            mensaje: "Usuario creado correctamente.",

            usuario

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor."

        });

    }

};
// =======================================
// LISTAR USUARIOS
// =======================================
export const listarUsuarios = async (req, res) => {

    try {

        const usuarios = await prisma.usuario.findMany({

            select: {
                id: true,
                nombre: true,
                correo: true,
                rol: true,
                createdAt: true
            },

            orderBy: {
                id: "asc"
            }

        });

        res.json(usuarios);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =======================================
// BUSCAR USUARIO
// =======================================
export const buscarUsuario = async (req, res) => {

    try {

        const { id } = req.params;

        const usuario = await prisma.usuario.findUnique({

            where: {
                id: Number(id)
            },

            select: {
                id: true,
                nombre: true,
                correo: true,
                rol: true,
                createdAt: true
            }

        });

        if (!usuario) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        res.json(usuario);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =======================================
// ACTUALIZAR USUARIO
// =======================================
export const actualizarUsuario = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            nombre,
            correo,
            password,
            rol
        } = req.body;

        const existe = await prisma.usuario.findUnique({

            where: {
                id: Number(id)
            }

        });

        if (!existe) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        // Validar correo duplicado
        const correoExistente = await prisma.usuario.findFirst({

            where: {
                correo,
                NOT: {
                    id: Number(id)
                }
            }

        });

        if (correoExistente) {

            return res.status(400).json({
                mensaje: "El correo ya está registrado por otro usuario."
            });

        }

        let passwordHash = existe.password;

        if (password) {

            passwordHash = await bcrypt.hash(password, 10);

        }

        const usuario = await prisma.usuario.update({

            where: {
                id: Number(id)
            },

            data: {
                nombre,
                correo,
                password: passwordHash,
                rol
            },

            select: {
                id: true,
                nombre: true,
                correo: true,
                rol: true
            }

        });

        res.json({

            mensaje: "Usuario actualizado correctamente",

            usuario

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor"

        });

    }

};

// =======================================
// ELIMINAR USUARIO
// =======================================
export const eliminarUsuario = async (req, res) => {

    try {

        const { id } = req.params;

        const usuario = await prisma.usuario.findUnique({

            where: {
                id: Number(id)
            }

        });

        if (!usuario) {

            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });

        }

        // No permitir eliminar el usuario autenticado
        if (req.usuario.id === Number(id)) {

            return res.status(400).json({
                mensaje: "No puedes eliminar tu propio usuario."
            });

        }

        // No permitir eliminar el último administrador
        if (usuario.rol === "ADMIN") {

            const totalAdmins = await prisma.usuario.count({

                where: {
                    rol: "ADMIN"
                }

            });

            if (totalAdmins === 1) {

                return res.status(400).json({
                    mensaje: "No se puede eliminar el último administrador."
                });

            }

        }

        await prisma.usuario.delete({

            where: {
                id: Number(id)
            }

        });

        res.json({

            mensaje: "Usuario eliminado correctamente."

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor"

        });

    }

};