import * as modelUsuario from "../models/usuario.model.js";

export const login = async function(objUsuario) {
    console.log("------------service------------");
    let results= await modelUsuario.login(objUsuario);
    console.log("luego del modelo");
    console.log(results);
    return results;
};

export const findById = async function(id_usuario) {
    console.log("------------service------------");
    let results= await modelUsuario.findById(id_usuario);
    return results;
};

export const getAll = async function() {
    console.log("------------service------------");
    const results= await modelUsuario.getAll();
    return results;
};

export const getById = async function(id_usuario) {
    console.log("------------service------------");
    const results= await modelUsuario.getById(id_usuario);
    return results;
};

export const create = async function(objUsuario) {
    const id_usuario= await modelUsuario.create(objUsuario);
    return id_usuario;
};

export const update = async function(id_usuario, objUsuario) {
    const results= await modelUsuario.update(id_usuario, objUsuario);
    return results;
};

export const deletes = async function(id_usuario) {
    const results= await modelUsuario.deletes(id_usuario);
    return results;
};
