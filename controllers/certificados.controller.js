import { Certificados } from '../models/certificados.model.js'

export const getAllCertificados = async (req, res) => {
    try {
        const certificados = await Certificados.findAll()
        return res.status(200).json(certificados)
    } catch (error) {
        console.error('Error al obtener certificados:', error)
        return res.status(500).json({ message: 'Error al obtener los certificados' })
    }
}

export const createCertificado = async (req, res) => {
    try {
        const body = req.body || {}
        const title = typeof body.title === 'string'
            ? body.title.trim()
            : typeof body.nombre === 'string'
                ? body.nombre.trim()
                : ''
        const file = typeof body.file === 'string'
            ? body.file.trim()
            : typeof body.enlace === 'string'
                ? body.enlace.trim()
                : ''
        if (!title || !file) {
            return res.status(400).json({ message: 'Nombre y enlace son obligatorios' })
        }
        const newCertificado = await Certificados.create({
            title,
            file
        })
        return res.status(201).json(newCertificado)
    } catch (error) {
        console.error('Error al crear certificado:', error)
        return res.status(500).json({ message: 'Error al crear el certificado' })
    }
}

export const deleteCertificado = async (req, res) => {
    const { id } = req.params
    try {
        const certificado = await Certificados.findByPk(id)
        if (!certificado) return res.status(404).json({ message: 'Certificado no encontrado' })
        await certificado.destroy()
        return res.status(200).json({ message: 'Certificado eliminado' })
    } catch (error) {
        console.error('Error al eliminar certificado:', error)
        return res.status(500).json({ message: 'Error al eliminar el certificado' })
    }
}