import React from 'react';
import TypewriterText from './TypewriterText';
import SectionHeading from './SectionHeading';

const letter = `Meu amor,

hoje e o seu dia, mas quem sente que ganhou um presente sou eu.

Voce tem esse jeito raro de transformar momentos simples em lembrancas bonitas. Seu sorriso muda o clima do meu mundo. Sua presenca deixa tudo mais leve, mais verdadeiro e mais nosso.

Eu criei este cantinho para voce lembrar, sempre que abrir, que existe alguem aqui torcendo por voce, admirando voce e escolhendo voce com o coracao inteiro.

Feliz aniversario. Que a vida te devolva, em dobro, toda a luz que voce espalha em mim.

Com todo o meu amor.`;

export default function Letter() {
  return (
    <section className="px-5 py-20 pb-36 sm:px-8 sm:py-28 sm:pb-40">
      <SectionHeading
        eyebrow="carta"
        title="Algo que eu queria te dizer"
      />
      <div className="mx-auto max-w-3xl rounded-[1.8rem] border border-white/10 bg-white/[0.06] p-6 shadow-wine backdrop-blur-2xl sm:p-10">
        <TypewriterText text={letter} />
      </div>
    </section>
  );
}
