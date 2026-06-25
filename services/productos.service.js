import * as modelProducto from "../models/producto.model.js";
import * as archivos from "../utils/archivos.js";
import * as archmulter from "../config/archmulter.js";

export const getAll = async function() {
    console.log("------------service productos.getAll------------");
    const results= await modelProducto.getAll();
    return results;
};

export const getById = async function(idProducto) {
    console.log("------------service productos.getById------------");
    const results= await modelProducto.getById(idProducto);
    console.log("luego del modelProducto");
    return results;
};

export const create = async function(objProducto) {
    const idProducto= await modelProducto.create(objProducto);
    return idProducto;
};

export const update = async function(id_producto, objProducto) {
    const results= await modelProducto.update(id_producto, objProducto);
    return results;
};

export const deletes = async function(id_producto) {
    const results= await modelProducto.deletes(id_producto);
    return results;
};

export const uploadProducto = function(req, res) {
    console.log("------------service------------");
    archmulter.uploadProducto(req, res);
};

export const downloadImagen = async function(idProducto) {
    console.log("------------service------------");
    const results= await modelProducto.getById(idProducto);
    console.log("luego del modelProducto: "+results[0].imagen_url);
    return archivos.getArchivo(results[0].imagen_url);
};
