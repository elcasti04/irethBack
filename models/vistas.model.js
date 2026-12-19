import sequelize from "../db/connect.js";
import { DataTypes } from "sequelize";

export const Vista = sequelize.define('Vista', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    pagina: {
        type: DataTypes.STRING,
        allowNull: false
    },
    visitanteId: {
        type: DataTypes.STRING,
        allowNull: false
    },
    dispositivo: {
        type: DataTypes.STRING,
        allowNull: true
    },
    referencia: {
        type: DataTypes.STRING,
        allowNull: true
    }
})
