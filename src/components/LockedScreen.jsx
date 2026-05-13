import { motion } from 'framer-motion';
import { LockKeyhole, Heart } from 'lucide-react';
import React from 'react';
import FloatingParticles from './FloatingParticles';

const units = [
  ['days', 'dias'],
  ['hours', 'horas'],
  ['minutes', 'min'],
  ['seconds', 'seg'],
];

export default function LockedScreen({ remaining }) {
  return (
    <motion.section
      className="relative grid min-h-screen place-items-center overflow-hidden bg-soft-radial px-5 py-12"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      <FloatingParticles />
      <div className="absolute inset-x-8 top-10 h-40 rounded-full bg-roseSoft/10 blur-3xl" />
      <motion.div
        className="relative z-10 w-full max-w-md rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 text-center shadow-wine backdrop-blur-2xl sm:p-8"
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <motion.div
          className="mx-auto mb-7 grid h-24 w-24 place-items-center rounded-full border border-roseSoft/20 bg-night/60 shadow-glow"
          animate={{ y: [0, -10, 0], rotate: [0, -2, 2, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <LockKeyhole className="h-10 w-10 text-roseSoft" />
        </motion.div>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 py-2 text-xs uppercase tracking-[0.28em] text-white/60">
          <Heart className="h-3.5 w-3.5 fill-roseSoft text-roseSoft" />
          capsula do tempo
        </div>

        <h1 className="font-serif text-4xl leading-tight text-white sm:text-5xl">
          Sua surpresa será liberada em breve ❤️
        </h1>
        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-white/68 sm:text-base">
          Eu guardei um pedacinho do nosso amor para abrir exatamente na hora certa.
        </p>

        <div className="mt-8 grid grid-cols-4 gap-2 sm:gap-3">
          {units.map(([key, label]) => (
            <div
              key={key}
              className="rounded-2xl border border-white/10 bg-night/45 px-2 py-4 shadow-inner"
            >
              <div className="font-serif text-2xl text-white sm:text-3xl">
                {String(remaining[key]).padStart(2, '0')}
              </div>
              <div className="mt-1 text-[0.65rem] uppercase tracking-[0.22em] text-white/45">
                {label}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-7 text-xs uppercase tracking-[0.26em] text-roseSoft/80">
          21 de maio de 2026 - 00:00
        </p>
      </motion.div>
    </motion.section>
  );
}
