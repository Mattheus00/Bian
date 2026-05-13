import { motion } from 'framer-motion';
import { Volume2, VolumeX, Music2 } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

export default function MusicPlayer() {
  const audioRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.45;
    audio.muted = true;
    audio
      .play()
      .then(() => setReady(true))
      .catch(() => setReady(false));
  }, []);

  function toggleMute() {
    const audio = audioRef.current;
    if (!audio) return;

    audio.muted = !muted;
    audio.play().catch(() => {});
    setMuted(!muted);
    setReady(true);
  }

  return (
    <motion.div
      className="fixed bottom-4 left-1/2 z-40 flex -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-night/70 px-4 py-3 shadow-glow backdrop-blur-2xl"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, duration: 0.7 }}
    >
      <audio ref={audioRef} src="/music/music.mp3" loop preload="metadata" />
      <div className="grid h-9 w-9 place-items-center rounded-full bg-white/[0.07]">
        <Music2 className="h-4 w-4 text-roseSoft" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-xs font-medium text-white">Nossa trilha</p>
        <p className="truncate text-[0.68rem] text-white/45">
          {ready ? 'tocando suavemente' : 'toque para iniciar'}
        </p>
      </div>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? 'Ativar musica' : 'Silenciar musica'}
        className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white transition hover:border-roseSoft/40 hover:text-roseSoft"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </button>
    </motion.div>
  );
}
