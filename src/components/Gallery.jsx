import { motion } from 'framer-motion';
import React from 'react';
import { photos } from '../data/moments';
import Photo from './Photo';
import SectionHeading from './SectionHeading';

export default function Gallery() {
  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="galeria"
        title="Pequenas provas de um amor enorme"
        text="Uma colecao de instantes para trocar quando quiser. E so substituir as fotos na pasta public/photos."
      />

      <div className="mx-auto columns-2 max-w-6xl gap-4 sm:columns-3 lg:columns-4">
        {photos.map((photo, index) => (
          <motion.div
            key={photo}
            className="mb-4 break-inside-avoid rounded-[1.1rem] border border-white/10 bg-white/[0.075] p-2 shadow-wine backdrop-blur-xl"
            initial={{ opacity: 0, y: 34, rotate: index % 2 ? 1.5 : -1.5 }}
            whileInView={{ opacity: 1, y: 0, rotate: index % 2 ? 0.8 : -0.8 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: (index % 4) * 0.05 }}
            whileHover={{ y: -7, rotate: 0, scale: 1.015 }}
          >
            <Photo
              src={photo}
              alt={`Memoria ${index + 1}`}
              className={`${index % 3 === 0 ? 'aspect-[3/4]' : 'aspect-square'} w-full rounded-xl`}
            />
            <div className="px-2 pb-2 pt-3 font-serif text-sm text-white/72">
              nosso instante #{index + 1}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
