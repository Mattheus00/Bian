import { motion, useMotionValue, useSpring } from 'framer-motion';
import React, { useEffect } from 'react';

export default function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 180, damping: 24 });
  const springY = useSpring(y, { stiffness: 180, damping: 24 });

  useEffect(() => {
    const move = (event) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
      document.documentElement.style.setProperty('--mouse-x', `${event.clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed z-[60] hidden h-6 w-6 rounded-full border border-roseSoft/70 mix-blend-screen shadow-[0_0_24px_rgba(246,181,200,0.45)] md:block"
      style={{ x: springX, y: springY }}
    />
  );
}
