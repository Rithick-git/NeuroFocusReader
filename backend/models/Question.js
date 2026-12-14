import mongoose from 'mongoose'

const QuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'fill-in-the-blank'],
      required: true,
    },
    options: {
      type: [String],
      default: [],
    },
    answer: {
      type: String,
      required: true,
    },
    explanation: {
      type: String,
      default: '',
    },
  },
  { timestamps: true },
)

export default mongoose.model('Question', QuestionSchema)
