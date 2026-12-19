import { Router } from 'express'
import { authMiddleware, verifyAdmin } from '../middleware/auth.middleware.js'
import { getVistas, createVista } from '../controllers/vistas.controller.js'

const router = Router()

router.get('/', authMiddleware, verifyAdmin, getVistas)
router.post('/', createVista)

export default router
