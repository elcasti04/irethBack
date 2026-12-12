import sequelize from "../db/connect.js";
import { DataTypes } from "sequelize";

export const Certificados = sequelize.define('Certificados', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    file: {
        type: DataTypes.STRING,
        allowNull: false,
    }
})