import { Projects } from '../models/projects.model.js'

export const getAllProjects = async (req, res) => {
    try {
        const projects = await Projects.findAll()
        
        res.status(200).json(projects)

    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los proyectos', error })
    }
}

export const getOneProject = async (req, res) => {
    const { id } = req.params
    try {
        const project = await Projects.findByPk(id)

        if(!project){
            res.status(404).json({ message: `No se encontro el projecto con id: ${id}` })
        }

        res.status(200).json(project)
    } catch (error) {
        res.status(500).json({ message: 'Erorr al traer el proyecto', error })
    }
}

export const createProject = async (req, res) => {
    const { titulo, descripcion, img, enlace } = req.body
    try {
        if(!titulo || !descripcion || !img || !enlace){
            res.status(401).json({ message: 'Faltan Datos' })
        }

        const project = await Projects.create({ titulo, descripcion, img, enlace })

        res.status(201).json(project)
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el projecto', error })
    }
}

export const deleteProject = async (req, res) => {
    const { id } = req.params

    try {
        const project = await Projects.findByPk(id)

        if(!project){
            res.status(404).json({ message: 'No se encontro el recurso' })
        }

        await project.destroy()

        res.status(200).json({ message: 'Proyecto eliminado' })
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el proyecto', error })
    }
}