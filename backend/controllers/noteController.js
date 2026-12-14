import Note from '../models/Note.js'
import User from '../models/User.js'

export const getNotes = async (req, res) => {
  const notes = await Note.find({ user: req.user._id }).sort({ createdAt: -1 })
  res.json(notes)
}

export const createNote = async (req, res) => {
  const { originalText, convertedText, title } = req.body
  if (!originalText || !convertedText) {
    return res.status(400).json({ message: 'Text is required to save a note.' })
  }

  const note = await Note.create({
    user: req.user._id,
    title: title || 'Saved note',
    originalText,
    convertedText,
  })

  await User.findByIdAndUpdate(req.user._id, { $push: { notes: note._id } })
  res.status(201).json(note)
}

export const deleteNote = async (req, res) => {
  const { id } = req.params
  const note = await Note.findOneAndDelete({ _id: id, user: req.user._id })
  if (!note) {
    return res.status(404).json({ message: 'Note not found.' })
  }
  res.json({ message: 'Note deleted successfully.' })
}
