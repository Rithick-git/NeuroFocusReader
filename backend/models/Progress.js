import mongoose from 'mongoose'

const ProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    points: {
      type: Number,
      default: 0,
    },
    xp: {
      type: Number,
      default: 0,
    },
    level: {
      type: Number,
      default: 1,
    },
    streak: {
      type: Number,
      default: 0,
    },
    completedQuestions: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
)

export default mongoose.model('Progress', ProgressSchema)
