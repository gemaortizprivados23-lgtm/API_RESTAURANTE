import prisma from "../config/prisma.js";
import bcrypt from "bcrypt";
import { generarToken } from "../utils/jwt.js";

// ===============================
// Registrar usuario
// ===============================
export const register = async (req, res) => {

    try {

        const { nombre, correo, password } = req.body;

        if (!nombre || !correo || !password) {
            return res.status(400).json({
                mensaje: "Todos los campos son obligatorios"
            });
        }

        const existe = await prisma.usuario.findUnique({
            where: {
                correo
            }
        });

        if (existe) {
            return res.status(400).json({
                mensaje: "El correo ya está registrado"
            });
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const usuario = await prisma.usuario.create({
            data: {
                nombre,
                correo,
                password: passwordHash
            }
        });

        res.status(201).json({
            mensaje: "Usuario registrado",
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                correo: usuario.correo,
                rol: usuario.rol
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// ===============================
// Login
// ===============================
export const login = async (req, res) => {

    try {

        const { correo, password } = req.body;

        const usuario = await prisma.usuario.findUnique({
            where: {
                correo
            }
        });

        if (!usuario) {
            return res.status(401).json({
                mensaje: "Credenciales incorrectas"
            });
        }

        const valido = await bcrypt.compare(
            password,
            usuario.password
        );

        if (!valido) {
            return res.status(401).json({
                mensaje: "Credenciales incorrectas"
            });
        }

        const token = generarToken(usuario);

        res.json({
            token
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// ===============================
// Perfil del usuario autenticado
// ===============================
export const perfil = async (req, res) => {

    try {

        const usuario = await prisma.usuario.findUnique({

            where: {
                id: req.usuario.id
            },

            select: {
                id: true,
                nombre: true,
                correo: true,
                rol: true
            }

        });

        res.json(usuario);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// ===============================
// Promover usuario a ADMIN
// ===============================
export const hacerAdmin = async (req, res) => {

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

        const actualizado = await prisma.usuario.update({
            where: {
                id: Number(id)
            },
            data: {
                rol: "ADMIN"
            }
        });

        res.json({
            mensaje: "Usuario promovido a ADMIN",
            usuario: {
                id: actualizado.id,
                nombre: actualizado.nombre,
                correo: actualizado.correo,
                rol: actualizado.rol
            }
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};