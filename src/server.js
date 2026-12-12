import app from "./app.js";
import sequelize from "../db/connect.js";

const PORT = 3000

const initServer = async () => {
    if (!process.env.DATA_BASE_URL) {
        throw new Error('Falta configurar DATA_BASE_URL')
    }
    try {
        console.log('Conectando Base de Datos')
        await sequelize.authenticate() 
        await sequelize.sync({ force: false })
        await sequelize.sync({ alter: false })

        console.log('Base de Datos Conectada')

        app.listen(PORT, '0.0.0.0', () => {
            console.log(`Servidor corrindo en el puerto http://localhost:${PORT}`)
            }
        )
    } catch (error) {
        console.error(error)
        process.exit(1)
    }
}

initServer()