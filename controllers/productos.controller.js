import fs from 'fs';
import * as sproductos from "../services/productos.service.js";

export const getAll = async function(req, res) {
    console.log("------------controller------------");
    try{
        const productos= await sproductos.getAll();
        console.log("... despues de sproductos.getAll()");
        res.json(productos || []);    
    }
    catch(error){
        res.status(500).json({"error":"Error obteniendo productos"});
    };
};

export const getById = async function(req, res) {
    console.log("req.params.id: "+req.params.id);
    try{
        let productos= await sproductos.getById(req.params.id);
        console.log("... despues de sproductos.getById()");
        res.json(productos || {});
    }catch(error){
        res.status(500).json({"error":"Error obteniendo producto"});
    };
};

export const create = async function(req, res) {
    const objProducto=req.body;
    console.log(objProducto);

    try{
        let idProducto= await sproductos.create(objProducto);
        console.log("... despues de sproductos.create()");
        res.json( {"idProducto":idProducto} );
    }catch(error){
        res.status(500).json({"error":"Error ingresando producto"});
    };
};

export const update = function(req, res) {
    console.log("------------controller------------");
    const objProducto=req.body;
    console.log(objProducto);
    sproductos.update(req.params.id, objProducto)
    .then(numRegistros => {
        console.log("... despues de sproductos.update()");
        res.json( {"numRegistros":numRegistros} );
    })
    .catch(err => {
        res.status(500).json({"error":"Error actualizando producto"});
    });
};

export const deletes = function(req, res) {
    sproductos.deletes(req.params.id)
    .then(numRegistros => {
        console.log("... despues de sproductos.deletes()");
        res.json( {"numRegistros":numRegistros} );
    })
    .catch(err => {
        res.status(500).json({"error":"Error eliminando producto"});
    });
};

export const upload = async function(req, res) {
    console.log("------------controller------------");
    try{
        sproductos.uploadProducto(req, res);
        console.log("response luego de upload");
    }catch(error){
        res.status(500).json({"error":"Error actualizando imagen"});
    };
};

export const download = async function(req, res) {
    console.log("------------controller------------");
    console.log("req.params.id: "+req.params.id);
    try{
        let rutaArchivo= await sproductos.downloadImagen(req.params.id);
        console.log("... despues de sproductos.downloadImagen()");
        if (fs.existsSync(rutaArchivo)) {
            res.download(rutaArchivo, 'imagen.jpg', (err) => {
                if (err) {
                    console.error('Error al descargar:', err);
                    res.status(500).send({"error":'Error al descargar el archivo'});
                }
            });
        } else {
            res.status(404).send({"error":'Archivo no encontrado'});
        }
    }catch(error){
        console.log(error);
        res.status(500).json({"error":"Error obteniendo imagen"});
    };
};
