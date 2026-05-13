import { AnimatePresence, motion } from 'framer-motion';
import Loader from './components/Loader';
import LockedScreen from './components/LockedScreen';
import MainExperience from './components/MainExperience';
import { useUnlockCountdown } from './hooks/useUnlockCountdown';
import React, { useEffect, useState } from 'react';

export default function App() {
  const { unlocked, remaining } = useUnlockCountdown();
  const [loading, setLoading] = useState(true);
  const bypassUnlock = import.meta.env.VITE_BYPASS_UNLOCK === 'true';

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main className="min-h-screen overflow-x-hidden bg-night text-champagne selection:bg-roseSoft selection:text-night">
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" />
        ) : unlocked || bypassUnlock ? (
          <motion.div
            key="main"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
          >
            <MainExperience />
          </motion.div>
        ) : (
          <LockedScreen key="locked" remaining={remaining} />
        )}
      </AnimatePresence>
    </main>
  );
}
