import { Router } from "express";
import { getAllProjects, getOneProject, createProject, deleteProject } from '../controllers/projects.controller.js'
import { authMiddleware, verifyAdmin } from '../middleware/auth.middleware.js'

const router = Router()

router.get('/', getAllProjects)
router.get('/', getOneProject)
router.post('/', authMiddleware, verifyAdmin, createProject)
router.delete('/', authMiddleware, verifyAdmin, deleteProject)

export default router