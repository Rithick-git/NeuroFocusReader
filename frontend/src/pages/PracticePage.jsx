import { useEffect, useMemo, useState } from 'react'
import api from '../utils/api.js'
import MascotToast from '../components/MascotToast.jsx'
import { Trophy, Sparkles, CheckCircle2, MessageSquare } from 'lucide-react'

const PracticePage = () => {
  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState(null)
  const [progress, setProgress] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const response = await api.get('/questions')
        setQuestions(response.data)
      } catch (error) {
        console.error(error)
      }
    }
    loadQuestions()
  }, [])

  const question = questions[currentIndex]

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!question || !answer.trim()) return

    setIsSubmitting(true)
    try {
      const response = await api.post('/questions/answer', {
        questionId: question._id,
        answer,
      })
      setFeedback(response.data)
      setProgress(response.data.progress)
      setAnswer('')
    } catch (error) {
      setFeedback({ message: 'We hit a snag. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const nextQuestion = () => {
    setFeedback(null)
    setAnswer('')
    setCurrentIndex((prev) => (prev + 1) % questions.length)
  }

  const progressSummary = useMemo(
    () => [
      { label: 'Level', value: progress?.level ?? '-' },
      { label: 'Points', value: progress?.points ?? '-' },
      { label: 'XP', value: progress?.xp ?? '-' },
    ],
    [progress],
  )

  return (
    <div className="space-y-8 pb-6">
      <section className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Reading practice</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">Positive practice with gentle feedback</h2>
            <p className="mt-3 max-w-2xl text-slate-400">Answer questions designed for dyslexia and ADHD-friendly reading skill building.</p>
          </div>
          <div className="rounded-3xl bg-slate-800 px-4 py-3 text-sm text-slate-300">
            {questions.length} questions loaded
          </div>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="rounded-[32px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft">
          <div className="mb-6 rounded-3xl border border-slate-800 bg-slate-950/90 p-5">
            <div className="flex items-center gap-3 text-slate-100">
              <Sparkles size={22} className="text-cyan-300" />
              <p className="font-semibold">Let the mascot cheer you on while you learn.</p>
            </div>
          </div>

          {question ? (
            <div className="space-y-5">
              <div className="rounded-[28px] bg-slate-950/95 p-6">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Question</p>
                <p className="mt-4 text-2xl font-semibold text-white">{question.question}</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {question.type === 'multiple-choice' && (
                  <div className="grid gap-3">
                    {question.options.map((option) => (
                      <label key={option} className="rounded-3xl border border-slate-700 bg-slate-950/95 p-4 text-slate-200 hover:border-cyan-400">
                        <input
                          type="radio"
                          name="answer"
                          value={option}
                          checked={answer === option}
                          onChange={(e) => setAnswer(e.target.value)}
                          className="mr-3"
                        />
                        {option}
                      </label>
                    ))}
                  </div>
                )}

                {question.type === 'true-false' && (
                  <div className="grid gap-3 md:grid-cols-2">
                    {['True', 'False'].map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setAnswer(option)}
                        className={`rounded-3xl border px-5 py-4 text-left transition ${
                          answer === option ? 'border-cyan-400 bg-cyan-400/10 text-white' : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-cyan-400'
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {question.type === 'fill-in-the-blank' && (
                  <label className="block text-sm text-slate-300">
                    Your answer
                    <input
                      type="text"
                      value={answer}
                      onChange={(e) => setAnswer(e.target.value)}
                      className="mt-3 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
                      placeholder="Type your answer gently..."
                    />
                  </label>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !answer.trim()}
                  className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? 'Scoring…' : 'Submit answer'}
                </button>
              </form>

              {feedback && (
                <div className="rounded-[28px] border border-slate-800 bg-slate-950/95 p-5 text-slate-100">
                  <div className="mb-3 flex items-center gap-3 text-cyan-300">
                    <CheckCircle2 size={22} />
                    <p className="font-semibold">{feedback.message}</p>
                  </div>
                  <p className="text-sm text-slate-400">Correct answer: {feedback.answer}</p>
                  <p className="mt-2 text-sm text-slate-400">{feedback.explanation}</p>
                  <button
                    onClick={nextQuestion}
                    className="mt-4 inline-flex items-center gap-2 rounded-3xl bg-slate-800 px-4 py-3 text-sm text-slate-100 transition hover:bg-slate-700"
                  >
                    Next question
                    <Trophy size={16} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-[28px] border border-slate-800 bg-slate-950/95 p-6 text-slate-400">
              Loading practice questions…
            </div>
          )}
        </div>

        <aside className="space-y-5 rounded-[32px] border border-slate-800 bg-slate-900/80 p-6 shadow-soft">
          <div className="rounded-[28px] border border-slate-800 bg-slate-950/95 p-5">
            <div className="flex items-center gap-3 text-white">
              <MessageSquare size={22} className="text-cyan-300" />
              <p className="font-semibold">Gentle encouragement</p>
            </div>
            <p className="mt-4 text-slate-400">All feedback is designed to keep you motivated — even if an answer feels hard.</p>
          </div>

          <div className="rounded-[28px] border border-slate-800 bg-slate-950/95 p-5">
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Progress snapshot</p>
            <div className="mt-4 grid gap-3">
              {progressSummary.map((item) => (
                <div key={item.label} className="rounded-3xl bg-slate-900/90 p-4 text-slate-100">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </section>

      <MascotToast message={feedback?.message || 'You are doing great — keep going!'} show={Boolean(feedback)} />
    </div>
  )
}

export default PracticePage
