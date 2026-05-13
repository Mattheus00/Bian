import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import React from 'react';

export default function Loader() {
  return (
    <motion.section
      className="fixed inset-0 z-50 grid place-items-center bg-night"
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      <div className="relative grid place-items-center">
        <motion.div
          className="absolute h-32 w-32 rounded-full border border-roseSoft/20"
          animate={{ scale: [1, 1.18, 1], opacity: [0.35, 0.08, 0.35] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="grid h-20 w-20 place-items-center rounded-full border border-white/10 bg-white/[0.04] shadow-glow backdrop-blur-xl"
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Heart className="h-8 w-8 fill-roseSoft text-roseSoft" />
        </motion.div>
      </div>
    </motion.section>
  );
}
