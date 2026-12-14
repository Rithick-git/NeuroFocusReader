import Settings from '../models/Settings.js'

export const getSettings = async (req, res) => {
  const settings = await Settings.findById(req.user.settings._id)
  if (!settings) {
    return res.status(404).json({ message: 'Settings not found.' })
  }
  res.json(settings)
}

export const updateSettings = async (req, res) => {
  const updates = req.body
  const settings = await Settings.findByIdAndUpdate(req.user.settings._id, updates, {
    new: true,
    runValidators: true,
  })
  if (!settings) {
    return res.status(404).json({ message: 'Settings not found.' })
  }
  res.json(settings)
}
