export const getProgress = async (req, res) => {
  const progress = req.user.progress
  if (!progress) {
    return res.status(404).json({ message: 'Progress data not found.' })
  }
  res.json(progress)
}
