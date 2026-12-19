import { Projects } from '../models/projects.model.js'

const validateId = (value) => {
    const id = Number(value)
    return Number.isInteger(id) && id > 0 ? id : null
}

const projectPayload = (body = {}) => {
    const nombre = typeof body.nombre === 'string'
        ? body.nombre.trim()
        : typeof body.titulo === 'string'
            ? body.titulo.trim()
            : ''
    const descripcion = typeof body.descripcion === 'string' ? body.descripcion.trim() : ''
    const tipo = typeof body.tipo === 'string' ? body.tipo.trim() : ''
    const img = typeof body.img === 'string' ? body.img.trim() : ''
    const enlace = typeof body.enlace === 'string' ? body.enlace.trim() : ''

    return { nombre, descripcion, tipo, img, enlace }
}

export const getProyectos = async (req, res) => {
    try {
        const projects = await Projects.findAll({ order: [['id', 'DESC']] })
        return res.status(200).json(projects)
    } catch (error) {
        console.error('Error al obtener proyectos:', error)
        return res.status(500).json({ message: 'Error al obtener los proyectos' })
    }
}

export const getProyectoById = async (req, res) => {
    const id = validateId(req.params.id)
    if (!id) return res.status(400).json({ message: 'ID de proyecto inválido' })

    try {
        const project = await Projects.findByPk(id)
        if (!project) return res.status(404).json({ message: 'Proyecto no encontrado' })
        return res.status(200).json(project)
    } catch (error) {
        console.error('Error al obtener proyecto:', error)
        return res.status(500).json({ message: 'Error al obtener el proyecto' })
    }
}

export const createProyecto = async (req, res) => {
    const payload = projectPayload(req.body)
    if (!payload.nombre || !payload.descripcion || !payload.tipo) {
        return res.status(400).json({ message: 'Nombre, descripción y tipo son obligatorios' })
    }

    try {
        const project = await Projects.create({
            ...payload,
            titulo: payload.nombre
        })
        return res.status(201).json(project)
    } catch (error) {
        console.error('Error al crear proyecto:', error)
        return res.status(500).json({ message: 'Error al crear el proyecto' })
    }
}

export const updateProyecto = async (req, res) => {
    const id = validateId(req.params.id)
    if (!id) return res.status(400).json({ message: 'ID de proyecto inválido' })

    try {
        const project = await Projects.findByPk(id)
        if (!project) return res.status(404).json({ message: 'Proyecto no encontrado' })

        const payload = projectPayload(req.body)
        if (payload.nombre === '' || payload.descripcion === '' || payload.tipo === '') {
            return res.status(400).json({ message: 'Nombre, descripción y tipo son obligatorios' })
        }

        await project.update({
            ...payload,
            titulo: payload.nombre
        })
        return res.status(200).json(project)
    } catch (error) {
        console.error('Error al actualizar proyecto:', error)
        return res.status(500).json({ message: 'Error al actualizar el proyecto' })
    }
}

export const deleteProyecto = async (req, res) => {
    const id = validateId(req.params.id)
    if (!id) return res.status(400).json({ message: 'ID de proyecto inválido' })

    try {
        const project = await Projects.findByPk(id)
        if (!project) return res.status(404).json({ message: 'Proyecto no encontrado' })
        await project.destroy()
        return res.status(200).json({ message: 'Proyecto eliminado correctamente' })
    } catch (error) {
        console.error('Error al eliminar proyecto:', error)
        return res.status(500).json({ message: 'Error al eliminar el proyecto' })
    }
}