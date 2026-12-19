import { Sequelize } from 'sequelize';

const sequelize = new Sequelize(process.env.DATA_BASE_URL, {
    dialect: 'postgres',
    protocol: 'postgres',
    define: {
        schema: 'public'
    },
    logging: false,
});

export default sequelize;