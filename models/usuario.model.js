import {DataTypes} from 'sequelize';
import orm from '../config/sequelize.js';

export const Usuario = orm.define('usuarios', {
    id_usuario:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [1, 80],
        }
    },
    email:{
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            len: [2, 150],
            isEmail: true
        }
    },
    password:{
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [5, 100]
        }
    },
    rol:{
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [2, 20],
        }
    },
    activo:{
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
},{
    freezeTableName: true,
    tableName: 'usuarios',
    timestamps: false,
});



export const login = async function(objUsuario) {
    console.log("------------model------------");
    const results= await orm.query(
            'select u.id_usuario, u.email, u.password, u.rol from restaurantedelivery.usuarios u '+
            'where u.email=? and u.activo=true', 
            {
                replacements: [objUsuario.email]
            }
        );
    console.log(results[0]);
    return results[0];
};

export const findById = async function(id_usuario) {
    console.log("------------model------------");
    const results= await orm.query(
            'select u.id_usuario, u.email, u.password, u.rol from restaurantedelivery.usuarios u '+
            'where u.id_usuario=? and u.activo=true', 
            {
                replacements: [id_usuario] 
            }
        );
    return results[0];
};

export const getAll = async function() {
    console.log("------------model------------");
    const results= await Usuario.findAll({
        where:{
            activo:true,
        }
    });
    return results.map(u=>u.toJSON());
};

export const getById = async function(id_usuario) {
    console.log("------------model------------");
    const results= await Usuario.findAll({
        where:{
            activo:true,
            id_usuario:id_usuario
        }
    });
    return results.map(u=>u.toJSON());
};

export const create = async function(objUsuario) {
    try{
        const usuario= await Usuario.create({
            nombre:objUsuario.nombre,
            email:objUsuario.email,
            password:objUsuario.password,
            rol:objUsuario.rol
        });
        console.log(usuario);
        return usuario.toJSON().id_usuario;
    }catch(error){
        console.log("excepcion...");
        console.log(error);
        throw error;
    }
};

export const update = async function(id_usuario, objUsuario) {
    try{
        const [updatedRows]= await Usuario.update({
            nombre:objUsuario.nombre,
            email:objUsuario.email,
            rol:objUsuario.rol
        },{
            where:{
                id_usuario:id_usuario
            }
        });
        console.log(updatedRows);
        return updatedRows;
    }catch(error){
        console.log("excepcion...");
        console.log(error);
        throw error;
    }
};

export const deletes = async function(id_usuario) {
    try{
        const [updatedRows]= await Usuario.update({
            activo:false
        },{
            where:{
                id_usuario:id_usuario
            }
        });
        console.log(updatedRows);
        return updatedRows;
    }catch(error){
        console.log("excepcion...");
        console.log(error);
        throw error;
    }
};
