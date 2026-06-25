import express from "express";
import * as cseguridad from "../controllers/seguridad.controller.js";

const router = express.Router();

router.post('/login', cseguridad.login);

router.post('/refresh-token', cseguridad.refreshToken);

export default router;
