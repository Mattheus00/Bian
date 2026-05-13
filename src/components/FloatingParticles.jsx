import { motion } from 'framer-motion';
import React from 'react';

const particles = Array.from({ length: 34 }, (_, index) => ({
  id: index,
  left: `${(index * 23) % 100}%`,
  delay: (index % 9) * 0.45,
  duration: 8 + (index % 7),
  size: 3 + (index % 4),
  symbol: index % 5 === 0 ? '♥' : '',
}));

export default function FloatingParticles() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute bottom-[-10vh] text-roseSoft/30"
          style={{
            left: particle.left,
            fontSize: particle.symbol ? particle.size * 3 : particle.size,
          }}
          animate={{
            y: ['0vh', '-115vh'],
            x: [0, particle.id % 2 ? 22 : -22, 0],
            opacity: [0, 0.55, 0],
            rotate: [0, particle.id % 2 ? 16 : -16],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'linear',
          }}
        >
          {particle.symbol || '•'}
        </motion.span>
      ))}
    </div>
  );
}
