import { Router } from "express";

import {
    crearUsuario,
    listarUsuarios,
    buscarUsuario,
    actualizarUsuario,
    eliminarUsuario
} from "../controllers/usuario.controller.js";

import auth from "../middlewares/auth.middleware.js";
import admin from "../middlewares/admin.middleware.js";
import apiKey from "../middlewares/apiKey.middleware.js";

const router = Router();

/*
====================================
TODAS LAS RUTAS REQUIEREN ADMIN
====================================
*/

// Crear usuario
router.post("/", apiKey, auth, admin, crearUsuario);

// Listar usuarios
router.get("/", apiKey, auth, admin, listarUsuarios);

// Buscar usuario
router.get("/:id", apiKey, auth, admin, buscarUsuario);

// Actualizar usuario
router.put("/:id", apiKey, auth, admin, actualizarUsuario);

// Eliminar usuario
router.delete("/:id", apiKey, auth, admin, eliminarUsuario);

export default router;