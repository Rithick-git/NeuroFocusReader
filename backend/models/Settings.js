import mongoose from 'mongoose'

const SettingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    theme: {
      type: String,
      enum: ['light', 'dark'],
      default: 'light',
    },
    preferredLanguage: {
      type: String,
      default: 'English',
    },
    fontStyle: {
      type: String,
      default: 'OpenDyslexic',
    },
    focusMode: {
      type: Boolean,
      default: true,
    },
    reducedMotion: {
      type: Boolean,
      default: false,
    },
    animationIntensity: {
      type: String,
      enum: ['low', 'medium', 'high'],
      default: 'medium',
    },
  },
  { timestamps: true },
)

export default mongoose.model('Settings', SettingsSchema)
