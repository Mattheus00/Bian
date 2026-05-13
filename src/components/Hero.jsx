import { motion } from 'framer-motion';
import { ArrowDown, Heart } from 'lucide-react';
import React from 'react';
import Photo from './Photo';

export default function Hero() {
  function scrollToStory() {
    document.getElementById('historia')?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <section className="relative flex min-h-[92vh] items-center px-5 pb-16 pt-8 sm:px-8">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-9 lg:grid-cols-[0.95fr_1.05fr]">
        <motion.div
          className="order-2 text-center lg:order-1 lg:text-left"
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-[0.68rem] uppercase tracking-[0.28em] text-white/58 backdrop-blur-xl">
            <Heart className="h-3.5 w-3.5 fill-roseSoft text-roseSoft" />
            feito para voce
          </div>
          <h1 className="mx-auto max-w-3xl font-serif text-5xl leading-[0.98] text-white sm:text-7xl lg:mx-0 lg:text-8xl">
            Feliz aniversário, meu amor ❤️
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/68 sm:text-lg lg:mx-0">
            Hoje eu queria te entregar mais do que palavras: um lugar inteiro para lembrar o quanto voce e amada, celebrada e inesquecivel para mim.
          </p>
          <button
            type="button"
            onClick={scrollToStory}
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-roseSoft px-6 py-4 text-sm font-semibold text-night shadow-glow transition hover:-translate-y-0.5 hover:bg-white"
          >
            Começar nossa história
            <ArrowDown className="h-4 w-4" />
          </button>
        </motion.div>

        <motion.div
          className="order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-lg"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative aspect-[4/5] rotate-[-1.5deg] overflow-hidden rounded-[2rem] border border-white/12 bg-white/[0.04] p-3 shadow-wine backdrop-blur-xl">
            <Photo
              src="/photos/foto01.jpg.jpeg"
              alt="Foto principal do casal"
              className="h-full w-full rounded-[1.45rem]"
            />
            <div className="absolute inset-3 rounded-[1.45rem] bg-gradient-to-t from-night/42 via-transparent to-white/6" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
