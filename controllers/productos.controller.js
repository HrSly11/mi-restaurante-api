import * as sproductos from "../services/productos.service.js";

export const getAll = function (req, res) {
    console.log("------------controller productos.getAll------------");
    sproductos.getAll()
        .then(productos => {
            res.json(productos || []);
        })
        .catch(err => {
            res.status(500).json({ "error": "Error obteniendo productos" });
        });
};

export const getById = function (req, res) {
    console.log(req.params.id);
    sproductos.getById(req.params.id)
        .then(producto => {
            res.json(producto || {});
        })
        .catch(err => {
            res.status(500).json({ "error": "Error obteniendo producto" });
        });
};

export const create = function (req, res) {
    const objProducto = req.body;
    console.log(objProducto);
    sproductos.create(
        objProducto.nombre,
        objProducto.descripcion,
        objProducto.precio,
        objProducto.id_categoria
    )
        .then(idProducto => {
            res.status(201).json({ "idProducto": idProducto });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error creando producto" });
        });
};

export const update = function (req, res) {
    console.log("------------controller productos.update------------");
    const objProducto = req.body;
    console.log(objProducto);
    sproductos.update(req.params.id, objProducto)
        .then(numRegistros => {
            res.json({ "numRegistros": numRegistros });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error actualizando producto" });
        });
};

export const deletes = function (req, res) {
    sproductos.deletes(req.params.id)
        .then(numRegistros => {
            res.json({ "numRegistros": numRegistros });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error eliminando producto" });
        });
};
