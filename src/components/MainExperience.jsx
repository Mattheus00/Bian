import React from 'react';
import CustomCursor from './CustomCursor';
import FloatingParticles from './FloatingParticles';
import Gallery from './Gallery';
import Hero from './Hero';
import Letter from './Letter';
import MusicPlayer from './MusicPlayer';
import Timeline from './Timeline';

export default function MainExperience() {
  return (
    <div className="relative min-h-screen bg-soft-radial">
      <CustomCursor />
      <FloatingParticles />
      <div className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(circle_at_var(--mouse-x,50%)_var(--mouse-y,20%),rgba(246,181,200,0.15),transparent_19rem)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-40 [background-image:linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="relative z-20">
        <Hero />
        <Timeline />
        <Gallery />
        <Letter />
      </div>
      <MusicPlayer />
    </div>
  );
}
