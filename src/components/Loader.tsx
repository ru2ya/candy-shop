import { motion } from 'framer-motion'
import { EASE } from '../lib/animations'
import { GiPeanut } from 'react-icons/gi'

const LETTERS = ['b', 'r', 'n', 'u', 't', 's']

export function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-roast-900"
      exit={{ y: '-100%', transition: { duration: 0.7, ease: EASE } }}
    >
      <motion.div
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-roast-600/40 blur-3xl"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-amber-600/30 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ scale: 0.6, opacity: 0, rotate: -8 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36"
      >
        <span className="absolute inset-0 animate-spin rounded-full border-4 border-dashed border-amber-400/60" />
        <img
          src="/logo.jpg"
          alt="Logo BRNUTS"
          className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-2xl sm:h-28 sm:w-28"
        />
      </motion.div>

      <div className="mt-6 flex overflow-hidden font-display text-5xl font-extrabold text-white sm:text-6xl">
        {LETTERS.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ y: '110%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.55, ease: EASE, delay: 0.2 + i * 0.06 }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="mt-7 h-1.5 w-52 overflow-hidden rounded-full bg-white/20">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
        />
      </div>

      <motion.p
        className="mt-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <GiPeanut className="animate-spin-slow text-amber-300" /> Torréfaction fraîche du rayon
      </motion.p>
    </motion.div>
  )
}