import { Router } from "express";

import {
    register,
    login,
    perfil,
    hacerAdmin
} from "../controllers/auth.controller.js";

import auth from "../middlewares/auth.middleware.js";
import apiKey from "../middlewares/apiKey.middleware.js";

const router = Router();

/*
====================================
AUTENTICACIÓN
====================================
*/

// Registro (requiere API Key)
router.post(
    "/register",
    apiKey,
    register
);

// Login (requiere API Key)
router.post(
    "/login",
    apiKey,
    login
);

// Perfil
router.get(
    "/perfil",
    apiKey,
    auth,
    perfil
);

// Promover a ADMIN
router.put(
    "/admin/:id",
    apiKey,
    auth,
    hacerAdmin
);

export default router;