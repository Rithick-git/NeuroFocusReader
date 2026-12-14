import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'
import connectDB from './db.js'
import authRoutes from './routes/auth.js'
import questionRoutes from './routes/questions.js'
import noteRoutes from './routes/notes.js'
import settingsRoutes from './routes/settings.js'
import progressRoutes from './routes/progress.js'
import { seedQuestions } from './data/seedQuestions.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('/api/auth', authRoutes)
app.use('/api/questions', questionRoutes)
app.use('/api/notes', noteRoutes)
app.use('/api/settings', settingsRoutes)
app.use('/api/progress', progressRoutes)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(500).json({ message: 'Server error.', error: err.message })
})

connectDB()
  .then(async () => {
    console.log('Connected to MongoDB')
    //await seedQuestions()
    app.listen(PORT, () => {
      console.log(`🚀 Server is actively running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Database connection failed:', error)
    process.exit(1)
  })
