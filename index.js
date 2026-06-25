import _express from "express";
import _bodyParser from "body-parser";
import cors from "cors";
import orm from './config/sequelize.js';

import PUERTO from "./utils/constantes.js";
import api from "./routes.js"

const app= _express();
app.use(_bodyParser.json());
app.use(cors());

//... endpoints ...
app.use("/api/v1", api);

//await orm.sync({});

//listar archivos en la web
app.use(_express.static('uploads'));

//... servidor ...
app.listen(PUERTO, () => {
    console.log('Servidor corriendo en http://localhost:' + PUERTO);
});
