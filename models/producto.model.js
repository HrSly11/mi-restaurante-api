import {Sequelize, DataTypes} from 'sequelize';
import orm from '../config/sequelize.js';
import {Categoria} from './categoria.model.js';

export const Producto = orm.define('productos', {
    id_producto:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    id_categoria:{
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            isInt: true
        },
        references:{
            model:Categoria,
            key:'id_categoria'
        }
    },
    nombre:{
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [1, 120],
        }
    },
    descripcion:{
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            len: [1, 300],
        }
    },
    precio:{
        type: DataTypes.DECIMAL,
        allowNull: false,
        validate: {
            isDecimal: true
        }
    },
    disponible:{
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
    imagen_url:{
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            len: [1, 255],
        }
    },
},{
    freezeTableName: true,
    tableName: 'productos',
    timestamps: false,
});

Categoria.hasMany(Producto, {foreignKey:'id_categoria'});
Producto.belongsTo(Categoria, {foreignKey:'id_categoria'});



export const connect = async function() {
    await orm.authenticate();
    console.log("conexion establecida");
}

export const getAll = async function() {
    console.log("------------model------------");
    const results= await Producto.findAll({
        include:[Categoria],
        where:{
            disponible:true,
        }
    });
    return results.map(u=>u.toJSON());
};

export const getById = async function(idProducto) {
    console.log("------------model------------");
    const results= await Producto.findAll({
        include:[Categoria],
        where:{
            disponible:true,
            id_producto:idProducto
        }
    });
    return results.map(u=>u.toJSON());
};

export const create = async function(objProducto) {
    try{
        const producto= await Producto.create({
            nombre:objProducto.nombre,
            descripcion:objProducto.descripcion,
            precio:objProducto.precio,
            id_categoria:objProducto.id_categoria
        });
        console.log(producto);
        return producto.toJSON().id_producto;
    }catch(error){
        console.log("excepcion...");
        console.log(error);
        throw error;
    }
};

export const update = async function(id_producto, objProducto) {
    try{
        const [updatedRows]= await Producto.update({
            nombre:objProducto.nombre,
            descripcion:objProducto.descripcion,
            precio:objProducto.precio,
            id_categoria:objProducto.id_categoria
        },{
            where:{
                id_producto:id_producto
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

export const deletes = async function(id_producto) {
    try{
        const [updatedRows]= await Producto.update({
            disponible:false
        },{
            where:{
                id_producto:id_producto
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

export const updateImagen = async function(id_producto, filename) {
    try{
        const [updatedRows]= await Producto.update({
            imagen_url:filename
        },{
            where:{
                id_producto:id_producto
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
