import { Certificados } from '../models/certificados.model.js'

export const getAllCertificados = async (req, res) => {
    try {
        const certificados = await Certificados.findAll()

        res.status(200).json(certificados)
    } catch (error) {
        console.error({ message: 'error al obtener los certificados', error })
    }
}

export const createCertificado = async (req, res) => {
    try {
        const { enlace } = req.body
        if(!enlace){ 
            res.status(400).json({ message: 'Faltan Datos' })
        }

        const newCertificado = await Certificados.create({
            enlace
        })

        res.status(201).json(newCertificado)

    } catch (error) {
        console.error({ message: 'Error al crear el certificado', error })
    }
}

export const deleteCertificado = async (req, res) => {
    const { id } = req.params
    try {
        const certificado = await Certificados.findByPk(id)

        if(!certificado){
            res.status(404).json({ message: 'No se encontro el recurso' })
        }

        await certificado.destroy()

        res.status(200).json({ message: 'Certificado eliminado' })
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el certificado', error })
    }
}