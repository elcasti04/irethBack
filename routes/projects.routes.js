import { Router } from "express";
import { getProyectos, getProyectoById, createProyecto, updateProyecto, deleteProyecto } from '../controllers/projects.controller.js'
import { authMiddleware, verifyAdmin } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/', getProyectos)
router.get('/:id', getProyectoById)
router.post('/', authMiddleware, verifyAdmin, createProyecto)
router.put('/:id', authMiddleware, verifyAdmin, updateProyecto)
router.delete('/:id', authMiddleware, verifyAdmin, deleteProyecto)

export default router