import express from "express";
import cors from "cors";
import api from "./routes.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/v1", api);

const PORT = 4001;
app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
});
