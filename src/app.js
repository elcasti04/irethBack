import express from 'express'
import certificadosRouter from '../routes/certificados.routes.js'
import userRouter from '../routes/user.routes.js'
import projectsRouter from '../routes/projects.routes.js'
import opinionesRouter from '../routes/opiniones.routes.js'
import loginRouter from '../routes/auth.routes.js'
import vistasRouter from '../routes/vistas.routes.js'

import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

const app = express()

app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))
app.use(cors({
    origin: true,
    credentials: true
}))


app.use(certificadosRouter)
app.use('/login', loginRouter)
app.use('/usuario', userRouter)
app.use('/proyectos', projectsRouter)
app.use('/vistas', vistasRouter)
app.use('/visitas', vistasRouter)
app.use('/opiniones', opinionesRouter)
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API del portafolio activa' })
})
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok' })
})
app.use((req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada' })
})
app.use((error, req, res, next) => {
    if (error instanceof SyntaxError && 'body' in error) {
        return res.status(400).json({ message: 'El cuerpo de la solicitud no contiene JSON válido' })
    }
    console.error('Error no controlado:', error)
    return res.status(500).json({ message: 'Error interno del servidor' })
})


export default app