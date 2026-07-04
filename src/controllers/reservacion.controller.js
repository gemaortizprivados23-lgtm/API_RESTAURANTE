import prisma from "../config/prisma.js";

// =====================================
// LISTAR RESERVACIONES
// =====================================
export const listarReservaciones = async (req, res) => {

    try {

        const reservaciones = await prisma.reservacion.findMany({

            include: {
                usuario: true,
                mesa: true
            },

            orderBy: {
                fecha: "asc"
            }

        });

        res.json(reservaciones);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =====================================
// BUSCAR RESERVACIÓN
// =====================================
export const buscarReservacion = async (req, res) => {

    try {

        const { id } = req.params;

        const reservacion = await prisma.reservacion.findUnique({

            where: {
                id: Number(id)
            },

            include: {
                usuario: true,
                mesa: true
            }

        });

        if (!reservacion) {

            return res.status(404).json({
                mensaje: "Reservación no encontrada"
            });

        }

        res.json(reservacion);

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =====================================
// CREAR RESERVACIÓN
// =====================================
export const crearReservacion = async (req, res) => {

    try {

        const {
            fecha,
            hora,
            comensales,
            mesaId
        } = req.body;

        const mesa = await prisma.mesa.findUnique({

            where: {
                id: Number(mesaId)
            }

        });

        if (!mesa) {

            return res.status(404).json({
                mensaje: "Mesa no encontrada"
            });

        }

        if (!mesa.activa) {

            return res.status(400).json({
                mensaje: "La mesa está inactiva"
            });

        }

        if (!mesa.disponible) {

            return res.status(400).json({
                mensaje: "La mesa no está disponible"
            });

        }

        if (comensales > mesa.capacidad) {

            return res.status(400).json({
                mensaje: "La cantidad de comensales supera la capacidad de la mesa"
            });

        }

        const existe = await prisma.reservacion.findFirst({

            where: {
                mesaId: Number(mesaId),
                fecha: new Date(fecha),
                hora,
                estado: {
                    not: "CANCELADA"
                }
            }

        });

        if (existe) {

            return res.status(400).json({
                mensaje: "La mesa ya está reservada para esa fecha y hora"
            });

        }

        const reservacion = await prisma.reservacion.create({

            data: {

                fecha: new Date(fecha),

                hora,

                comensales,

                usuarioId: req.usuario.id,

                mesaId: Number(mesaId)

            },

            include: {
                usuario: true,
                mesa: true
            }

        });

        res.status(201).json({

            mensaje: "Reservación creada",

            reservacion

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};

// =====================================
// ACTUALIZAR RESERVACIÓN
// =====================================
export const actualizarReservacion = async (req, res) => {

    try {

        const { id } = req.params;

        const {
            fecha,
            hora,
            comensales,
            estado,
            mesaId
        } = req.body;

        const mesa = await prisma.mesa.findUnique({
            where: {
                id: Number(mesaId)
            }
        });

        if (!mesa) {
            return res.status(404).json({
                mensaje: "Mesa no encontrada"
            });
        }

        if (!mesa.activa) {
            return res.status(400).json({
                mensaje: "La mesa está inactiva"
            });
        }

        if (comensales > mesa.capacidad) {
            return res.status(400).json({
                mensaje: "La cantidad de comensales supera la capacidad de la mesa"
            });
        }

        const conflicto = await prisma.reservacion.findFirst({

            where: {

                id: {
                    not: Number(id)
                },

                mesaId: Number(mesaId),

                fecha: new Date(fecha),

                hora,

                estado: {
                    not: "CANCELADA"
                }

            }

        });

        if (conflicto) {

            return res.status(400).json({
                mensaje: "Ya existe otra reservación para esa mesa en ese horario"
            });

        }

        const reservacion = await prisma.reservacion.update({

            where: {
                id: Number(id)
            },

            data: {
                fecha: new Date(fecha),
                hora,
                comensales,
                estado,
                mesaId: Number(mesaId)
            },

            include: {
                usuario: true,
                mesa: true
            }

        });

        res.json({

            mensaje: "Reservación actualizada",

            reservacion

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensaje: "Error interno del servidor"
        });

    }

};
// =====================================
// ELIMINAR RESERVACIÓN
// =====================================
export const eliminarReservacion = async (req, res) => {

    try {

        const { id } = req.params;

        await prisma.reservacion.delete({

            where: {
                id: Number(id)
            }

        });

        res.json({

            mensaje: "Reservación eliminada"

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor"

        });

    }

};

// =====================================
// CONFIRMAR RESERVACIÓN
// =====================================
export const confirmarReservacion = async (req, res) => {

    try {

        const { id } = req.params;

        const reservacion = await prisma.reservacion.update({

            where: {
                id: Number(id)
            },

            data: {
                estado: "CONFIRMADA"
            }

        });

        res.json({

            mensaje: "Reservación confirmada",

            reservacion

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor"

        });

    }

};

// =====================================
// CANCELAR RESERVACIÓN
// =====================================
export const cancelarReservacion = async (req, res) => {

    try {

        const { id } = req.params;

        const reservacion = await prisma.reservacion.update({

            where: {
                id: Number(id)
            },

            data: {
                estado: "CANCELADA"
            }

        });

        res.json({

            mensaje: "Reservación cancelada",

            reservacion

        });

    } catch (error) {

        console.error(error);

        res.status(500).json({

            mensaje: "Error interno del servidor"

        });

    }

};