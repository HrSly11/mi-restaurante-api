import express from "express";
import * as cpedidos from "../controllers/pedidos.controller.js";

const router = express.Router();

router.get("/", cpedidos.getAll);
router.get("/:id", cpedidos.getById);
router.post("/", cpedidos.create);
router.put("/:id", cpedidos.update);
router.patch("/:id", cpedidos.update);
router.delete("/:id", cpedidos.deletes);

export default router;
