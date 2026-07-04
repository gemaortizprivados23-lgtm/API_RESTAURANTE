import { Router } from "express";

import {
    listarMesas,
    buscarMesa,
    crearMesa,
    actualizarMesa,
    eliminarMesa
} from "../controllers/mesa.controller.js";

import auth from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";

const router = Router();

// Públicas
router.get("/", listarMesas);
router.get("/:id", buscarMesa);

// Solo ADMIN
router.post("/", auth, admin, crearMesa);
router.put("/:id", auth, admin, actualizarMesa);
router.delete("/:id", auth, admin, eliminarMesa);

export default router;