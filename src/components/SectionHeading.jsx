import { motion } from 'framer-motion';
import React from 'react';

export default function SectionHeading({ eyebrow, title, text }) {
  return (
    <motion.div
      className="mx-auto mb-10 max-w-2xl text-center sm:mb-14"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.75, ease: 'easeOut' }}
    >
      <p className="mb-3 text-xs uppercase tracking-[0.34em] text-roseSoft/75">
        {eyebrow}
      </p>
      <h2 className="font-serif text-4xl leading-tight text-white sm:text-6xl">
        {title}
      </h2>
      {text && <p className="mt-4 text-sm leading-7 text-white/58 sm:text-base">{text}</p>}
    </motion.div>
  );
}
