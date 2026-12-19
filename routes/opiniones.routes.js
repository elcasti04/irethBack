import { getAllOpiniones, createOpinion, deleteOpinion } from '../controllers/opiniones.controller.js'
import { authMiddleware, verifyAdmin } from '../middleware/auth.middleware.js'
import { Router } from 'express'

const router = Router()

router.get('/', getAllOpiniones)
router.post('/', createOpinion)
router.delete('/:id', authMiddleware, verifyAdmin, deleteOpinion)

export default router