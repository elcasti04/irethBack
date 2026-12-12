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
    const { userName, comentario, calificacion } = req.body
    try {
        if(!userName || !comentario || calificacion){
            res.status(401).json({ message: 'Faltan Datos' })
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
            res.status(401).json({ message: 'No se encontro la Opinion a eliminar' })
        }

        await opinion.destroy()

        res.status(200).json({ message: 'Opinion eliminada correctamente' })

    } catch (error) {
        res.status(500).json({ message: 'Error al borrar la Opinion', error })
    }
}