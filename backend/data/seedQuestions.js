import Question from '../models/Question.js'
import sampleQuestions from './questions.js'

export async function seedQuestions() {
  const count = await Question.countDocuments()
  if (count === 0) {
    await Question.create(sampleQuestions)
    console.log('Seeded default questions into MongoDB')
  }
}
