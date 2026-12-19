import { Opiniones } from '../models/opiniones.model.js'

export const getAllOpiniones = async (req, res) => {
    try {
        const opiniones = await Opiniones.findAll()

        res.status(200).json(opiniones)
    } catch (error) {
        res.status(500).json({ message: 'Error al crear la opinion', error })
    }
}

export const createOpinion = async (req, res) => {
    const body = req.body || {}
    const userName = typeof body.userName === 'string'
        ? body.userName.trim()
        : typeof body.nombre === 'string'
            ? body.nombre.trim()
            : ''
    const comentario = typeof body.comentario === 'string' ? body.comentario.trim() : ''
    const calificacion = Number(body.calificacion)
    try {
        if (!userName || !comentario || !Number.isInteger(calificacion) || calificacion < 1 || calificacion > 5) {
            return res.status(400).json({ message: 'Nombre, comentario y calificación válida son obligatorios' })
        }

        const newOpinion = await Opiniones.create({ userName, comentario, calificacion })

        res.status(201).json(newOpinion)
    } catch (error) {
      res.status(500).json({ message: 'Error al crear la Opinion', error })  
    }
}

export const deleteOpinion = async (req, res) => {
    const { id } = req.params
    try {
        
        const opinion = await Opiniones.findByPk(id)
        
        if(!opinion){
            return res.status(404).json({ message: 'No se encontro la Opinion a eliminar' })
        }

        await opinion.destroy()

        res.status(200).json({ message: 'Opinion eliminada correctamente' })

    } catch (error) {
        console.error('Error al borrar la Opinion:', error)
        return res.status(500).json({ message: 'Error al borrar la Opinion' })  
    }
}