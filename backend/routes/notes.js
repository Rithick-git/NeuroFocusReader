import express from 'express'
import { getNotes, createNote, deleteNote } from '../controllers/noteController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', requireAuth, getNotes)
router.post('/', requireAuth, createNote)
router.delete('/:id', requireAuth, deleteNote)

export default router
