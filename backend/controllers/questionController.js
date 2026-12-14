import Question from '../models/Question.js'
import Progress from '../models/Progress.js'

const positiveMessages = [
  'Great effort! Keep going 🌟',
  'You’re learning step by step 🧠',
  'Awesome try! Let’s continue 🚀',
  'Nice work! Every answer helps.',
]

const getPositiveMessage = () => {
  return positiveMessages[Math.floor(Math.random() * positiveMessages.length)]
}

export const getQuestions = async (req, res) => {
  const questions = await Question.find().limit(8)
  res.json(questions)
}

export const answerQuestion = async (req, res) => {
  const { questionId, answer } = req.body
  if (!questionId || answer === undefined) {
    return res.status(400).json({ message: 'Question ID and answer are required.' })
  }

  const question = await Question.findById(questionId)
  if (!question) {
    return res.status(404).json({ message: 'Question not found.' })
  }

  const progress = await Progress.findById(req.user.progress._id)
  if (!progress) {
    return res.status(404).json({ message: 'Progress not found.' })
  }

  const normalizedAnswer = String(answer).trim().toLowerCase()
  const normalizedCorrect = String(question.answer).trim().toLowerCase()
  const isCorrect = normalizedAnswer === normalizedCorrect

  let pointsGain = isCorrect ? 15 : 5
  let xpGain = isCorrect ? 20 : 8
  let streakIncrease = isCorrect ? 1 : 0

  progress.points += pointsGain
  progress.xp += xpGain
  progress.completedQuestions += 1
  progress.streak = isCorrect ? progress.streak + 1 : progress.streak
  progress.level = Math.max(1, Math.floor(progress.xp / 100) + 1)
  await progress.save()

  res.json({
    isCorrect,
    message: getPositiveMessage(),
    answer: question.answer,
    explanation: question.explanation,
    progress,
  })
}
