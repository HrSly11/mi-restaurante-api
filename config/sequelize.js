import Sequelize from 'sequelize';

const orm = new Sequelize('restaurantedelivery', 'root', '12345', 
        {
            host: 'localhost', 
            dialect: 'mysql',
            pool: {
                max: 2,
                idle: 10000,
                acquire: 60000,
            },
        }
    );

export default orm;
