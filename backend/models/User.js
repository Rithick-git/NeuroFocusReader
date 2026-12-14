import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    progress: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Progress',
    },
    settings: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Settings',
    },
    notes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Note',
      },
    ],
  },
  { timestamps: true },
)

export default mongoose.model('User', UserSchema)
