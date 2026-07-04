import prisma from "../config/prisma.js";

// =============================
// Listar todas las mesas
// =============================
export const listarMesas = async (req, res) => {

    try {

        const mesas = await prisma.mesa.findMany({
            orderBy: {
                numero: "asc"
            }
        });

        res.json(mesas);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =============================
// Buscar mesa por ID
// =============================
export const buscarMesa = async (req, res) => {

    try {

        const { id } = req.params;

        const mesa = await prisma.mesa.findUnique({
            where: {
                id: Number(id)
            }
        });

        if (!mesa) {
            return res.status(404).json({
                mensaje: "Mesa no encontrada"
            });
        }

        res.json(mesa);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =============================
// Crear mesa
// =============================
export const crearMesa = async (req, res) => {

    try {

        const {
            numero,
            capacidad,
            disponible,
            activa
        } = req.body;

        const existe = await prisma.mesa.findUnique({
            where: {
                numero
            }
        });

        if (existe) {
            return res.status(400).json({
                mensaje: "El número de mesa ya existe"
            });
        }

        const mesa = await prisma.mesa.create({

            data: {
                numero,
                capacidad,
                disponible,
                activa
            }

        });

        res.status(201).json({
            mensaje: "Mesa creada",
            mesa
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =============================
// Actualizar mesa
// =============================
export const actualizarMesa = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            numero,
            capacidad,
            disponible,
            activa
        } = req.body;

        const mesa = await prisma.mesa.update({

            where: {
                id: Number(id)
            },

            data: {
                numero,
                capacidad,
                disponible,
                activa
            }

        });

        res.json({
            mensaje: "Mesa actualizada",
            mesa
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =============================
// Eliminar mesa
// =============================
export const eliminarMesa = async (req, res) => {

    try {

        const { id } = req.params;

        await prisma.mesa.delete({
            where: {
                id: Number(id)
            }
        });

        res.json({
            mensaje: "Mesa eliminada"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};