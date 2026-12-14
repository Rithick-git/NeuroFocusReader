import { useEffect, useMemo, useState } from 'react'
import api from '../utils/api.js'
import { convertDyslexiaText, speakText } from '../utils/helpers.js'
import MascotToast from '../components/MascotToast.jsx'
import { ArrowUpRight, Save, Trash2 } from 'lucide-react'

const ConverterPage = () => {
  const [sourceText, setSourceText] = useState('')
  const [fontSize, setFontSize] = useState(20)
  const [lineSpacing, setLineSpacing] = useState(1.8)
  const [wordSpacing, setWordSpacing] = useState(1)
  const [message, setMessage] = useState('Paste text and refresh your focus.')
  const [noteSaved, setNoteSaved] = useState(false)
  const [savedNotes, setSavedNotes] = useState([])

  const convertedText = useMemo(
    () => convertDyslexiaText({ text: sourceText, fontSize, lineSpacing, wordSpacing }),
    [sourceText, fontSize, lineSpacing, wordSpacing],
  )

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const response = await api.get('/notes')
        setSavedNotes(response.data)
      } catch (error) {
        console.error(error)
      }
    }
    loadNotes()
  }, [])

  const handleSave = async () => {
    if (!sourceText.trim()) return
    try {
      const words = sourceText.trim().split(/\s+/)
      const generatedTitle = words.slice(0, 4).join(' ') + (words.length > 4 ? '...' : '')
      
      const response = await api.post('/notes', {
        originalText: sourceText,
        convertedText,
        title: generatedTitle,
      })
      setSavedNotes((prev) => [response.data, ...prev])
      setMessage('Your note has been saved with calm clarity.')
      setNoteSaved(true)
      setTimeout(() => setNoteSaved(false), 2500)
    } catch (error) {
      setMessage('Unable to save right now. Try again soon.')
    }
  }

  const handleDelete = async (noteId, e) => {
    e.stopPropagation() // Prevent loading the note when clicking delete
    try {
      await api.delete(`/notes/${noteId}`)
      setSavedNotes((prev) => prev.filter((note) => note._id !== noteId))
      setMessage('Note deleted successfully.')
    } catch (error) {
      setMessage('Unable to delete note right now.')
    }
  }

  return (
    <div className="space-y-8 pb-6">
      <section className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
        <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300/80">Dyslexia & ADHD Bionic Converter</p>
            <h2 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">Create a calmer reading view</h2>
            <p className="mt-3 max-w-2xl text-slate-500 dark:text-slate-400">Adjust spacing, font size, and rhythm for distraction-free reading with an ADHD-friendly layout.</p>
          </div>
          <button
            onClick={() => speakText(sourceText)}
            className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <ArrowUpRight size={16} />
            Listen
          </button>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6 rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
          <div className="space-y-3">
            <p className="text-sm text-slate-500 dark:text-slate-400">Your source text</p>
            <textarea
              value={sourceText}
              onChange={(e) => setSourceText(e.target.value)}
              rows={10}
              className="w-full resize-none rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-900 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              placeholder="Paste the text you want to convert for reading comfort..."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              Font size
              <input
                type="range"
                min={16}
                max={28}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <span className="text-slate-200">{fontSize}px</span>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Line spacing
              <input
                type="range"
                min={1.4}
                max={2.4}
                step={0.1}
                value={lineSpacing}
                onChange={(e) => setLineSpacing(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <span className="text-slate-200">{lineSpacing.toFixed(1)}x</span>
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              Word spacing
              <input
                type="range"
                min={1}
                max={4}
                value={wordSpacing}
                onChange={(e) => setWordSpacing(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
              <span className="text-slate-700 dark:text-slate-200">{wordSpacing}x</span>
            </label>
          </div>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110"
          >
            <Save size={16} />
            Save note
          </button>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white/80 p-6 shadow-soft dark:border-slate-800 dark:bg-slate-900/80">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-600 dark:text-cyan-300/80">Preview</p>
              <h3 className="mt-3 text-xl font-semibold text-slate-900 dark:text-white">Bionic focus reading</h3>
            </div>
            <span className="rounded-3xl bg-slate-100 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-600 dark:bg-slate-800 dark:text-slate-300">calming</span>
          </div>

          <div
            className="bionic-preview-container min-h-[360px] max-h-[420px] overflow-y-auto rounded-[28px] border border-slate-200 bg-white p-5 text-slate-900 dark:border-slate-800 dark:bg-slate-950/95 dark:text-slate-100"
            style={{ fontSize: `${fontSize}px`, lineHeight: lineSpacing, wordSpacing: `${wordSpacing * 0.15}rem`, fontFamily: 'OpenDyslexic, system-ui, sans-serif' }}
            dangerouslySetInnerHTML={{
              __html: convertedText || '<p class="text-slate-400 dark:text-slate-500">Preview appears here as you type.</p>'
            }}
          />

          <div className="mt-5 rounded-3xl bg-slate-100/80 p-4 text-sm text-slate-600 dark:bg-slate-800/80 dark:text-slate-300">{message}</div>
          
          <div className="mt-5 rounded-[28px] border border-slate-200 bg-slate-50 p-4 text-slate-600 dark:border-slate-800 dark:bg-slate-950/90 dark:text-slate-300">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Saved notes</p>
            <ul className="mt-3 space-y-3 max-h-[300px] overflow-y-auto pr-1">
              {savedNotes.map((note) => (
                <li
                  key={note._id}
                  onClick={() => setSourceText(note.originalText)}
                  className="group relative flex flex-col justify-between rounded-3xl bg-white p-4 text-slate-900 shadow-soft dark:bg-slate-900 dark:text-slate-200 dark:shadow-none hover:bg-cyan-500/5 dark:hover:bg-cyan-500/10 cursor-pointer transition-all border border-transparent hover:border-cyan-500/20"
                >
                  <div className="pr-8">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{note.title}</p>
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 line-clamp-2">{note.originalText}</p>
                  </div>
                  <button
                    onClick={(e) => handleDelete(note._id, e)}
                    className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 transition opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Delete note"
                  >
                    <Trash2 size={16} />
                  </button>
                </li>
              ))}
              {!savedNotes.length && <li className="text-sm text-slate-400 dark:text-slate-500">No saved notes yet.</li>}
            </ul>
          </div>
        </div>
      </section>

      <MascotToast message={noteSaved ? 'Note saved! Keep your focus gentle.' : 'Try adjusting spacing for easier reading.'} show={noteSaved || Boolean(sourceText)} />
    </div>
  )
}

export default ConverterPage
