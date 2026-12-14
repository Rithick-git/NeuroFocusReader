import mongoose from 'mongoose'

const NoteSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      default: 'Saved text note',
    },
    originalText: {
      type: String,
      required: true,
    },
    convertedText: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
)

export default mongoose.model('Note', NoteSchema)
