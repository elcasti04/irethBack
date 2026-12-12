import sequelize from "../db/connect.js";
import { DataTypes } from "sequelize";

export const Projects = sequelize.define('Projects', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    img: {
        type: DataTypes.STRING,
        allowNull: true
    },
    enlace: {
        type: DataTypes.STRING,
        allowNull: true
    }
})