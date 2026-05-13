import { motion } from 'framer-motion';
import React from 'react';
import { timeline } from '../data/moments';
import Photo from './Photo';
import SectionHeading from './SectionHeading';

export default function Timeline() {
  return (
    <section id="historia" className="relative px-5 py-20 sm:px-8 sm:py-28">
      <SectionHeading
        eyebrow="nossa linha do tempo"
        title="Momentos que viraram eternidade"
        text="Algumas memorias nao ficam no passado. Elas acompanham a gente como luz baixa, bonita e constante."
      />

      <div className="mx-auto max-w-4xl">
        <div className="relative">
          <div className="absolute left-5 top-0 h-full w-px bg-gradient-to-b from-roseSoft/0 via-roseSoft/45 to-roseSoft/0 sm:left-1/2" />
          {timeline.map((item, index) => (
            <motion.article
              key={item.title}
              className={`relative mb-10 flex sm:mb-14 ${
                index % 2 ? 'sm:justify-end' : 'sm:justify-start'
              }`}
              initial={{ opacity: 0, y: 42 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.28 }}
              transition={{ duration: 0.75, ease: 'easeOut' }}
            >
              <div className="absolute left-[0.85rem] top-9 z-10 h-4 w-4 rounded-full border-2 border-night bg-roseSoft shadow-glow sm:left-1/2 sm:-translate-x-1/2" />
              <div className="ml-12 w-[calc(100%-3rem)] rounded-[1.45rem] border border-white/10 bg-white/[0.055] p-3 shadow-wine backdrop-blur-xl sm:ml-0 sm:w-[44%]">
                <Photo
                  src={item.image}
                  alt={item.title}
                  className="aspect-[4/3] w-full rounded-[1rem]"
                />
                <div className="p-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-roseSoft/75">
                    {item.date}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl text-white">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/58">{item.text}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
