import { getAllCertificados, createCertificado, deleteCertificado } from '../controllers/certificados.controller.js'
import { Router } from 'express'
import { authMiddleware, verifyAdmin } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/certificados', getAllCertificados)
router.post('/certificados', authMiddleware, verifyAdmin, createCertificado)
router.delete('/certificados/:id', authMiddleware, verifyAdmin, deleteCertificado)

export default router
