import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import User from '../models/User.js'
import Settings from '../models/Settings.js'
import Progress from '../models/Progress.js'

dotenv.config()

const createToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET || 'neurofocus-secret', {
    expiresIn: '7d',
  })
}

export const signup = async (req, res) => {
  try {
    const { username, email, password, preferredLanguage, theme } = req.body

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Please fill all required fields.' })
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({ message: 'Email already registered.' })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const settings = new Settings({
      theme: theme || 'light',
      preferredLanguage: preferredLanguage || 'English',
      fontStyle: 'OpenDyslexic',
      focusMode: true,
      reducedMotion: false,
      animationIntensity: 'medium',
    })

    const progress = new Progress({
      points: 0,
      xp: 0,
      level: 1,
      streak: 0,
      completedQuestions: 0,
    })

    const user = new User({
      username,
      email,
      password: hashedPassword,
      settings: settings._id,
      progress: progress._id,
    })

    settings.user = user._id
    progress.user = user._id

    await user.save()
    await settings.save()
    await progress.save()

    const token = createToken(user._id)
    res.status(201).json({ token, user: { id: user._id, username, email, settings, progress } })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ message: 'Please provide email and password.' })
    }

    const user = await User.findOne({ email }).populate('settings progress')
    if (!user) {
      return res.status(401).json({ message: 'Invalid login credentials.' })
    }

    const passwordMatch = await bcrypt.compare(password, user.password)
    if (!passwordMatch) {
      return res.status(401).json({ message: 'Invalid login credentials.' })
    }

    const token = createToken(user._id)
    res.json({ token, user: { id: user._id, username: user.username, email: user.email, settings: user.settings, progress: user.progress } })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}

export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('settings progress notes')
    if (!user) {
      return res.status(404).json({ message: 'User not found.' })
    }

    res.json({
      id: user._id,
      username: user.username,
      email: user.email,
      settings: user.settings,
      progress: user.progress,
      notes: user.notes,
    })
  } catch (error) {
    console.error('Get profile error:', error)
    res.status(500).json({ message: 'Internal Server Error' })
  }
}
