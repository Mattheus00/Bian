import { motion, useInView } from 'framer-motion';
import React, { useEffect, useRef, useState } from 'react';

export default function TypewriterText({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [display, setDisplay] = useState('');

  useEffect(() => {
    if (!inView) return;

    let index = 0;
    const timer = window.setInterval(() => {
      index += 1;
      setDisplay(text.slice(0, index));
      if (index >= text.length) window.clearInterval(timer);
    }, 26);

    return () => window.clearInterval(timer);
  }, [inView, text]);

  return (
    <motion.p
      ref={ref}
      className="min-h-[18rem] whitespace-pre-line font-serif text-xl leading-9 text-white/82 sm:text-2xl sm:leading-10"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.7 }}
    >
      {display}
      <span className="ml-1 inline-block h-6 w-px translate-y-1 bg-roseSoft" />
    </motion.p>
  );
}
