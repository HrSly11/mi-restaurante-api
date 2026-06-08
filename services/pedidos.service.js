import pool from "../config/db.js";

// pedidos -> clientes -> empleados

export const getAll = function () {
    console.log("------------service pedidos.getAll------------");
    return new Promise((resolve, reject) => {
        pool.query(
            "SELECT ped.id_pedido, ped.tipo, ped.estado, ped.fecha_pedido, " +
            "ped.subtotal, ped.descuento, ped.total, " +
            "cli.nombre AS cliente_nombre, cli.apellido AS cliente_apellido, cli.email AS cliente_email, " +
            "emp.nombre AS empleado_nombre, emp.apellido AS empleado_apellido, emp.cargo " +
            "FROM pedidos ped " +
            "INNER JOIN clientes cli ON ped.id_cliente = cli.id_cliente " +
            "INNER JOIN empleados emp ON ped.id_empleado = emp.id_empleado " +
            "ORDER BY ped.fecha_pedido DESC",
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results);
            }
        );
    });
};

export const getById = function (id_pedido) {
    console.log("------------service pedidos.getById------------");
    return new Promise((resolve, reject) => {
        pool.query(
            "SELECT ped.id_pedido, ped.tipo, ped.estado, ped.fecha_pedido, ped.notas, " +
            "ped.subtotal, ped.descuento, ped.total, " +
            "cli.nombre AS cliente_nombre, cli.apellido AS cliente_apellido, " +
            "cli.email AS cliente_email, cli.telefono AS cliente_telefono, " +
            "emp.nombre AS empleado_nombre, emp.apellido AS empleado_apellido, emp.cargo " +
            "FROM pedidos ped " +
            "INNER JOIN clientes cli ON ped.id_cliente = cli.id_cliente " +
            "INNER JOIN empleados emp ON ped.id_empleado = emp.id_empleado " +
            "WHERE ped.id_pedido = ?",
            [id_pedido],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results[0]);
            }
        );
    });
};

export const create = function (tipo, id_cliente, id_empleado, notas) {
    return new Promise((resolve, reject) => {
        pool.query(
            "INSERT INTO pedidos(tipo, id_cliente, id_empleado, estado, notas) " +
            "VALUES(?, ?, ?, 'recibido', ?)",
            [tipo, id_cliente, id_empleado, notas],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.insertId);
            }
        );
    });
};

export const update = function (id_pedido, objPedido) {
    return new Promise((resolve, reject) => {
        pool.query(
            "UPDATE pedidos SET estado = ?, notas = ? WHERE id_pedido = ?",
            [objPedido.estado, objPedido.notas, id_pedido],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.affectedRows);
            }
        );
    });
};

export const deletes = function (id_pedido) {
    return new Promise((resolve, reject) => {
        pool.query(
            "UPDATE pedidos SET estado = 'cancelado' WHERE id_pedido = ?",
            [id_pedido],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.affectedRows);
            }
        );
    });
};
