import { Op } from 'sequelize'
import { Vista } from '../models/vistas.model.js'

const classifyDevice = (explicit, userAgent) => {
    if (typeof explicit === 'string') {
        const value = explicit.trim().toLowerCase()
        if (value === 'escritorio' || value === 'desktop') return 'Escritorio'
        if (value === 'movil' || value === 'móvil' || value === 'mobile') return 'Móvil'
        if (value === 'tablet') return 'Tablet'
    }

    const ua = typeof userAgent === 'string' ? userAgent : ''
    if (/tablet|ipad/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua))) return 'Tablet'
    if (/mobile|iphone|ipod|android/i.test(ua)) return 'Móvil'
    return 'Escritorio'
}

export const getVistas = async (req, res) => {
    try {
        const vistas = await Vista.findAll({ order: [['createdAt', 'DESC']] })
        return res.status(200).json(vistas)
    } catch (error) {
        console.error('Error al obtener vistas:', error)
        return res.status(500).json({ message: 'Error al obtener el historial de visitas' })
    }
}

export const createVista = async (req, res) => {
    const body = req.body || {}
    const pagina = typeof body.pagina === 'string' ? body.pagina.trim().slice(0, 500) : ''
    const visitanteId = typeof body.visitanteId === 'string' ? body.visitanteId.trim().slice(0, 128) : ''
    const referencia = typeof body.referencia === 'string' ? body.referencia.trim().slice(0, 1000) : ''

    if (!pagina || !visitanteId) {
        return res.status(400).json({ message: 'Página e identificador de visitante son obligatorios' })
    }

    try {
        const cutoff = new Date(Date.now() - 30 * 60 * 1000)
        const repeated = await Vista.findOne({
            where: {
                pagina,
                visitanteId,
                createdAt: { [Op.gte]: cutoff }
            },
            order: [['createdAt', 'DESC']]
        })

        if (repeated) {
            return res.status(200).json(repeated)
        }

        const dispositivo = classifyDevice(body.dispositivo, req.headers['user-agent'])
        const vista = await Vista.create({ pagina, visitanteId, dispositivo, referencia })
        return res.status(201).json(vista)
    } catch (error) {
        console.error('Error al registrar vista:', error)
        return res.status(500).json({ message: 'Error al registrar la visita' })
    }
}
