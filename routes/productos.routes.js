import express from "express";
import * as cproductos from "../controllers/productos.controller.js";

const router = express.Router();

router.get("/", cproductos.getAll);

router.post("/upload", cproductos.upload);

router.get("/download/:id", cproductos.download);

router.get("/:id", cproductos.getById);

router.post("/", cproductos.create);

router.put("/:id", cproductos.update);

router.patch("/:id", cproductos.update);

router.delete("/:id", cproductos.deletes);

export default router;
