export const convertDyslexiaText = ({ text, fontSize, lineSpacing, wordSpacing }) => {
  if (!text) return ''

  // Split by newlines to preserve paragraph spacing
  const paragraphs = text.split(/\r?\n/)

  const htmlParagraphs = paragraphs.map((paragraph) => {
    if (!paragraph.trim()) return ''

    // Split by spaces into words
    const words = paragraph.split(' ')
    const processedWords = words.map((word) => {
      if (!word) return ''

      // Separate alphanumeric part from punctuation
      const match = word.match(/^([a-zA-Z0-9'-]+)(.*)$/)
      if (!match) return word

      const cleanWord = match[1]
      const punctuation = match[2]

      const length = cleanWord.length
      const midpoint = Math.ceil(length / 2)

      const boldPart = cleanWord.substring(0, midpoint)
      const normalPart = cleanWord.substring(midpoint)

      // Wrap first half in <b> tags and the rest in normal weight
      return `<b>${boldPart}</b>${normalPart}${punctuation}`
    })

    // Join words together with visual spacing
    return `<p class="mb-4">${processedWords.join(' ')}</p>`
  })

  return htmlParagraphs.filter(Boolean).join('')
}

export const speakText = (text) => {
  if (!window.speechSynthesis) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 0.95
  utterance.pitch = 1.05
  utterance.lang = 'en-US'
  window.speechSynthesis.speak(utterance)
}

export const formatPoints = (value) => `${value.toLocaleString()} pts`

export const calmQuote = () => {
  const quotes = [
    'Steady progress is still progress.',
    'A calm mind reads with confidence.',
    'Each step builds a stronger focus.',
    'You are making your reading journey easier.',
  ]
  return quotes[Math.floor(Math.random() * quotes.length)]
}
