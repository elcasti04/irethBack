import app from "./app.js";
import sequelize from "../db/connect.js";
import { DataTypes } from "sequelize";

const PORT = Number(process.env.PORT) || 3000

const initServer = async () => {
    if (!process.env.DATA_BASE_URL) {
        throw new Error('Falta configurar DATA_BASE_URL')
    }
    try {
        console.log('Conectando Base de Datos')
        await sequelize.authenticate() 
        await sequelize.sync({ force: false })
        const queryInterface = sequelize.getQueryInterface()
        const projectColumns = await queryInterface.describeTable('Projects')
        if (!projectColumns.nombre) {
            await queryInterface.addColumn('Projects', 'nombre', {
                type: DataTypes.STRING,
                allowNull: true
            })
        }
        if (!projectColumns.tipo) {
            await queryInterface.addColumn('Projects', 'tipo', {
                type: DataTypes.STRING,
                allowNull: true,
                defaultValue: 'personal'
            })
        }
        await sequelize.query('UPDATE "Projects" SET "nombre" = COALESCE(NULLIF("nombre", \'\'), "titulo", \'Proyecto sin nombre\') WHERE "nombre" IS NULL OR "nombre" = \'\'')
        await sequelize.query('UPDATE "Projects" SET "tipo" = COALESCE(NULLIF("tipo", \'\'), \'personal\') WHERE "tipo" IS NULL OR "tipo" = \'\'')
        await queryInterface.changeColumn('Projects', 'nombre', {
            type: DataTypes.STRING,
            allowNull: false
        })
        await queryInterface.changeColumn('Projects', 'tipo', {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'personal'
        })

        console.log('Base de Datos Conectada')

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor corrindo en el puerto http://localhost:${PORT}`)
            }
        )
    } catch (error) {
        console.error('No fue posible conectar PostgreSQL:', error)
        console.log(`La API permanecerá activa en el puerto ${PORT}`)
        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor activo sin base de datos: http://localhost:${PORT}`)
        })
    }
}

initServer()