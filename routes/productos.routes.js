import express from "express";
import * as cproductos from "../controllers/productos.controller.js";
import * as mauth from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", cproductos.getAll);

router.post("/upload", mauth.authMiddleware(), cproductos.upload);

router.get("/download/:id", cproductos.download);

router.get("/:id", cproductos.getById);

router.post("/", mauth.authMiddleware(), cproductos.create);

router.put("/:id", mauth.authMiddleware(["admin"]), cproductos.update);

router.patch("/:id", mauth.authMiddleware(), cproductos.update);

router.delete("/:id", mauth.authMiddleware(), cproductos.deletes);

export default router;
