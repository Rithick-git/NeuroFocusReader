import { AnimatePresence, motion } from 'framer-motion'

const MascotToast = ({ message, show }) => {
  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.95 }}
          className="pointer-events-none fixed bottom-6 right-6 z-50 w-[320px] rounded-[28px] border border-slate-800 bg-slate-900/95 p-5 shadow-soft"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/15 text-cyan-300">
              <span className="text-2xl">🦋</span>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.24em] text-cyan-300/80">Mascot</p>
              <p className="mt-1 text-sm text-slate-100">{message}</p>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default MascotToast
