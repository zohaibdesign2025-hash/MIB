import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

interface PreloaderProps {
  onFinish: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onFinish }) => {
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const [bgReady, setBgReady] = useState(false);

  useEffect(() => {
    // Safety fallback so preloader never stalls even on slow network
    const maxTimer = setTimeout(() => {
      onFinishRef.current();
    }, 3600);
    return () => clearTimeout(maxTimer);
  }, []);

  useEffect(() => {
    // Wait until background illustration has painted (or max 500ms fallback), then display cleanly for 2.2s
    const readyTimer = bgReady
      ? setTimeout(() => onFinishRef.current(), 2200)
      : setTimeout(() => setBgReady(true), 500);

    return () => clearTimeout(readyTimer);
  }, [bgReady]);

  return (
    <motion.div
      role="status"
      aria-label="Mums in Bahrain"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.02,
        transition: { duration: 0.45, ease: [0.2, 0.7, 0.2, 1] },
      }}
      onClick={() => onFinishRef.current()}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#dff2ff] px-6 overflow-hidden cursor-pointer select-none"
    >
      {/* Full-Bleed Animated Background Illustration */}
      <motion.img
        src="/assets/aistudio/School_d1be92c7.jpg"
        alt="Mums in Bahrain"
        onLoad={() => setBgReady(true)}
        onError={() => setBgReady(true)}
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.3, ease: [0.2, 0.7, 0.2, 1] }}
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
      />

      {/* Subtle Soft Scrim for Centerpiece Contrast */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at center, rgba(31, 36, 33, 0.34) 0%, rgba(31, 36, 33, 0.16) 55%, rgba(31, 36, 33, 0.28) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Center Animated Mums in Bahrain Logo & Progress Bar */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.68, opacity: 0, rotate: -5, y: 12 }}
          animate={{ scale: 1, opacity: 1, rotate: 0, y: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
        >
          <motion.img
            src="/assets/mib/logo.png"
            alt="Mums in Bahrain"
            animate={{ scale: [1, 1.05, 1], y: [0, -5, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            className="h-[80px] sm:h-[98px] w-auto object-contain [filter:drop-shadow(2.5px_0_0_rgba(255,255,255,0.98))_drop-shadow(-2.5px_0_0_rgba(255,255,255,0.98))_drop-shadow(0_2.5px_0_rgba(255,255,255,0.98))_drop-shadow(0_-2.5px_0_rgba(255,255,255,0.98))_drop-shadow(0_14px_28px_rgba(31,36,33,0.42))]"
          />
        </motion.div>

        {/* Animated Brand Progress Bar */}
        <div className="mt-6 w-56 sm:w-72 h-2.5 rounded-full bg-white/90 p-0.5 shadow-[0_10px_24px_-6px_rgba(31,36,33,0.4)] border border-white overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.1, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'left center' }}
            className="relative h-full w-full rounded-full bg-gradient-to-r from-[#cd0f41] via-[#f99128] to-[#a3cd39] overflow-hidden"
          >
            <motion.div
              animate={{ x: ['-100%', '200%'] }}
              transition={{ duration: 1.05, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent"
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
