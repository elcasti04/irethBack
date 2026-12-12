import express from 'express'
import certificadosRouter from '../routes/certificados.routes.js'
import userRouter from '../routes/user.routes.js'
import projectsRouter from '../routes/projects.routes.js'
import opinionesRouter from '../routes/opiniones.routes.js'
import loginRouter from '../routes/auth.routes.js'

import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'

const app = express()

app.use(helmet())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(morgan('dev'))
app.use(cors({
    origin: 'http://localhost:5173'
}))


app.use(certificadosRouter)
app.use('/login', loginRouter)
app.use('/usuario', userRouter)
app.use('/projectos', projectsRouter)
app.use('/opiniones', opinionesRouter)
app.get('/', (req, res) => {
    res.send('Hola mundo')
})


export default app