import {Sequelize, DataTypes} from 'sequelize';
import orm from '../config/sequelize.js';

export const Categoria = orm.define('categorias', {
    id_categoria:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre:{
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            len: [1, 60],
        }
    },
    descripcion:{
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            len: [1, 200],
        }
    },
    activo:{
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true
    },
},{
    freezeTableName: true,
    tableName: 'categorias',
    timestamps: false,
});

export const getAll = async function() {
    console.log("------------model------------");
    const results= await Categoria.findAll({
        where:{
            activo:true,
        }
    });
    return results.map(u=>u.toJSON());
};
