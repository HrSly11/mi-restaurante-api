import * as spedidos from "../services/pedidos.service.js";

export const getAll = function (req, res) {
    console.log("------------controller pedidos.getAll------------");
    spedidos.getAll()
        .then(pedidos => {
            res.json(pedidos || []);
        })
        .catch(err => {
            res.status(500).json({ "error": "Error obteniendo pedidos" });
        });
};

export const getById = function (req, res) {
    console.log(req.params.id);
    spedidos.getById(req.params.id)
        .then(pedido => {
            res.json(pedido || {});
        })
        .catch(err => {
            res.status(500).json({ "error": "Error obteniendo pedido" });
        });
};

export const create = function (req, res) {
    const objPedido = req.body;
    console.log(objPedido);
    spedidos.create(
        objPedido.tipo,
        objPedido.id_cliente,
        objPedido.id_empleado,
        objPedido.notas
    )
        .then(idPedido => {
            res.status(201).json({ "idPedido": idPedido });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error creando pedido" });
        });
};

export const update = function (req, res) {
    console.log("------------controller pedidos.update------------");
    const objPedido = req.body;
    console.log(objPedido);
    spedidos.update(req.params.id, objPedido)
        .then(numRegistros => {
            res.json({ "numRegistros": numRegistros });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error actualizando pedido" });
        });
};

export const deletes = function (req, res) {
    spedidos.deletes(req.params.id)
        .then(numRegistros => {
            res.json({ "numRegistros": numRegistros });
        })
        .catch(err => {
            res.status(500).json({ "error": "Error cancelando pedido" });
        });
};
