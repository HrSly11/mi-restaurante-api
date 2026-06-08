import pool from "../config/db.js";

// productos -> categorias -> detalle_pedidos
// Muestra cada producto con su categoria y cuantas veces fue pedido

export const getAll = function () {
    console.log("------------service productos.getAll------------");
    return new Promise((resolve, reject) => {
        pool.query(
            "SELECT p.id_producto, p.nombre, p.precio, p.disponible, " +
            "c.nombre AS categoria, c.descripcion AS categoria_descripcion, " +
            "COUNT(dp.id_detalle) AS veces_pedido " +
            "FROM productos p " +
            "INNER JOIN categorias c ON p.id_categoria = c.id_categoria " +
            "INNER JOIN detalle_pedidos dp ON p.id_producto = dp.id_producto " +
            "GROUP BY p.id_producto, p.nombre, p.precio, p.disponible, c.nombre, c.descripcion " +
            "ORDER BY veces_pedido DESC",
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results);
            }
        );
    });
};

export const getById = function (id_producto) {
    console.log("------------service productos.getById------------");
    return new Promise((resolve, reject) => {
        pool.query(
            "SELECT p.id_producto, p.nombre, p.precio, p.disponible, p.descripcion, " +
            "c.nombre AS categoria, c.descripcion AS categoria_descripcion, " +
            "COUNT(dp.id_detalle) AS veces_pedido " +
            "FROM productos p " +
            "INNER JOIN categorias c ON p.id_categoria = c.id_categoria " +
            "INNER JOIN detalle_pedidos dp ON p.id_producto = dp.id_producto " +
            "WHERE p.id_producto = ? " +
            "GROUP BY p.id_producto, p.nombre, p.precio, p.disponible, p.descripcion, c.nombre, c.descripcion",
            [id_producto],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results[0]);
            }
        );
    });
};

export const create = function (nombre, descripcion, precio, id_categoria) {
    return new Promise((resolve, reject) => {
        pool.query(
            "INSERT INTO productos(nombre, descripcion, precio, id_categoria, disponible) " +
            "VALUES(?, ?, ?, ?, true)",
            [nombre, descripcion, precio, id_categoria],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.insertId);
            }
        );
    });
};

export const update = function (id_producto, objProducto) {
    return new Promise((resolve, reject) => {
        pool.query(
            "UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, id_categoria = ? " +
            "WHERE id_producto = ?",
            [objProducto.nombre, objProducto.descripcion, objProducto.precio, objProducto.id_categoria, id_producto],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.affectedRows);
            }
        );
    });
};

export const deletes = function (id_producto) {
    return new Promise((resolve, reject) => {
        pool.query(
            "UPDATE productos SET disponible = false WHERE id_producto = ?",
            [id_producto],
            (err, results) => {
                console.log(results);
                if (err) reject(err);
                else resolve(results.affectedRows);
            }
        );
    });
};
