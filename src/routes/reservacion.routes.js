import { Router } from "express";

import {
    listarReservaciones,
    buscarReservacion,
    crearReservacion,
    actualizarReservacion,
    eliminarReservacion,
    confirmarReservacion,
    cancelarReservacion
} from "../controllers/reservacion.controller.js";

import auth from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import apiKey from "../middlewares/apiKey.middleware.js";

const router = Router();

/*
=================================
PÚBLICAS
=================================
*/

router.get("/", listarReservaciones);

router.get("/:id", buscarReservacion);

/*
=================================
AUTENTICADO
=================================
*/

router.post(
    "/",
    apiKey,
    auth,
    crearReservacion
);

router.put(
    "/:id",
    apiKey,
    auth,
    actualizarReservacion
);

router.delete(
    "/:id",
    apiKey,
    auth,
    eliminarReservacion
);

/*
=================================
ADMIN
=================================
*/

router.put(
    "/confirmar/:id",
    apiKey,
    auth,
    admin,
    confirmarReservacion
);

router.put(
    "/cancelar/:id",
    apiKey,
    auth,
    admin,
    cancelarReservacion
);

export default router;