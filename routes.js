import express from "express";
import rproductos from "./routes/productos.routes.js";
import rpedidos from "./routes/pedidos.routes.js";
import rseguridad from "./routes/seguridad.routes.js";

const router = express.Router();

router.use("/seguridad", rseguridad);
router.use("/productos", rproductos);
router.use("/pedidos", rpedidos);

export default router;
