import express from 'express'
import { getQuestions, answerQuestion } from '../controllers/questionController.js'
import { requireAuth } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', requireAuth, getQuestions)
router.post('/answer', requireAuth, answerQuestion)

export default router
