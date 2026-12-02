import React, { useEffect, useId, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

/* Minimalist Restrained Animated Background Patterns (Airy editorial margins only) */
export const GlobalAnimatedPatterns: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const ySlow = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const yReverse = useTransform(scrollYProgress, [0, 1], [-20, 70]);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 18;
      const ny = (e.clientY / window.innerHeight - 0.5) * 18;
      setPointer({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 900"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="mib-playful-grid"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="18" cy="24" r="1.4" fill="#cd0f41" opacity="0.1" />
            <circle cx="78" cy="64" r="1.6" fill="#a3cd39" opacity="0.16" />
            <circle cx="48" cy="102" r="1.2" fill="#f99128" opacity="0.12" />
          </pattern>

          <radialGradient id="vec3d-green" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#e6ff94" />
            <stop offset="55%" stopColor="#a3cd39" />
            <stop offset="100%" stopColor="#5a7b0b" />
          </radialGradient>
          <radialGradient id="vec3d-orange" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ffe1a8" />
            <stop offset="55%" stopColor="#f99128" />
            <stop offset="100%" stopColor="#b35900" />
          </radialGradient>
          <radialGradient id="vec3d-teal" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#94f5e5" />
            <stop offset="55%" stopColor="#1c9a86" />
            <stop offset="100%" stopColor="#0d574b" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#mib-playful-grid)" />

        {/* Single Subtle Flowing Horizon Curve */}
        <motion.path
          d="M-60 220 Q 340 165 720 225 T 1520 205"
          fill="none"
          stroke="#a3cd39"
          strokeWidth="1.4"
          strokeDasharray="6 12"
          opacity="0.22"
          animate={{ x: [0, 26, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Just 3 Calm Outer-Margin Accents on Wide Desktop Screens */}
        <motion.g
          className="hidden lg:block"
          style={{ y: ySlow }}
          animate={{ x: pointer.x * 0.6, y: pointer.y * 0.6 }}
          transition={{ type: 'spring', stiffness: 55, damping: 18 }}
          opacity="0.7"
        >
          <motion.circle
            cx="32"
            cy="270"
            r="9"
            fill="url(#vec3d-teal)"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="1406"
            cy="295"
            r="11"
            fill="url(#vec3d-orange)"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>

        <motion.g
          className="hidden lg:block"
          style={{ y: yReverse }}
          animate={{ x: -pointer.x * 0.5, y: -pointer.y * 0.5 }}
          transition={{ type: 'spring', stiffness: 50, damping: 18 }}
          opacity="0.65"
        >
          <motion.circle
            cx="1392"
            cy="640"
            r="8"
            fill="url(#vec3d-green)"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.g>
      </svg>
    </div>
  );
};

/* Glossy 3D Clay Social Media Icons */
export const SocialCartoonIcon: React.FC<{ socialKey: 'fb' | 'inst' | 'tt' | 'pin' }> = ({
  socialKey,
}) => {
  const uid = useId().replace(/:/g, '');

  switch (socialKey) {
    case 'fb': {
      const gradId = `s3d-fb-${uid}`;
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(24,119,242,0.35)]" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="30%" cy="25%" r="80%">
              <stop offset="0%" stopColor="#6eb4ff" />
              <stop offset="55%" stopColor="#1877f2" />
              <stop offset="100%" stopColor="#0b4699" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="#1877f2" />
          <rect x="2" y="2" width="28" height="28" rx="9" fill={`url(#${gradId})`} />
          <path d="M5 9C5 5.5 7.5 3.5 11 3.5h10c2.2 0 4 .8 4.8 2" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          <path
            d="M18.6 26.5v-8.8h2.9l.5-3.4h-3.4v-2.1c0-1 .3-1.7 1.7-1.7h1.8V7.4c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.5h-2.9v3.4h2.9v8.8h3.5Z"
            fill="#ffffff"
          />
        </svg>
      );
    }
    case 'inst': {
      const gradId = `s3d-ig-${uid}`;
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(214,41,118,0.35)]" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="25%" cy="85%" r="95%">
              <stop offset="0%" stopColor="#ffea96" />
              <stop offset="32%" stopColor="#fa7e1e" />
              <stop offset="68%" stopColor="#d62976" />
              <stop offset="100%" stopColor="#6c23a6" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="#d62976" />
          <rect x="2" y="2" width="28" height="28" rx="9" fill={`url(#${gradId})`} />
          <path d="M5 9C5 5.5 7.5 3.5 11 3.5h10c2.2 0 4 .8 4.8 2" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          <rect x="7.8" y="7.8" width="16.4" height="16.4" rx="5" fill="none" stroke="#ffffff" strokeWidth="2.1" />
          <circle cx="16" cy="16" r="3.8" fill="none" stroke="#ffffff" strokeWidth="2" />
          <circle cx="20.9" cy="11.1" r="1.3" fill="#ffffff" />
        </svg>
      );
    }
    case 'tt': {
      const gradId = `s3d-tt-${uid}`;
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(29,161,242,0.35)]" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="30%" cy="25%" r="80%">
              <stop offset="0%" stopColor="#7cd1ff" />
              <stop offset="55%" stopColor="#1da1f2" />
              <stop offset="100%" stopColor="#0b67a3" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="#1da1f2" />
          <rect x="2" y="2" width="28" height="28" rx="9" fill={`url(#${gradId})`} />
          <path d="M5 9C5 5.5 7.5 3.5 11 3.5h10c2.2 0 4 .8 4.8 2" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          <path
            d="M24 11c-.6.3-1.3.5-2 .6.7-.4 1.3-1.1 1.6-2-.7.4-1.5.7-2.3.9a3.5 3.5 0 0 0-6.1 3.2A10 10 0 0 1 8 10a3.5 3.5 0 0 0 1.1 4.7c-.6 0-1.1-.2-1.6-.4v.1a3.5 3.5 0 0 0 2.8 3.4c-.3.1-.6.1-.9.1-.2 0-.4 0-.7-.1a3.5 3.5 0 0 0 3.3 2.5 7.1 7.1 0 0 1-5.2 1.5 10 10 0 0 0 5.4 1.6c6.5 0 10.1-5.4 10.1-10.1v-.5c.7-.5 1.3-1.1 1.7-1.8Z"
            fill="#ffffff"
          />
        </svg>
      );
    }
    case 'pin': {
      const gradId = `s3d-pin-${uid}`;
      return (
        <svg viewBox="0 0 32 32" className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(230,0,35,0.35)]" aria-hidden="true">
          <defs>
            <radialGradient id={gradId} cx="30%" cy="25%" r="80%">
              <stop offset="0%" stopColor="#ff6b81" />
              <stop offset="55%" stopColor="#e60023" />
              <stop offset="100%" stopColor="#8a0015" />
            </radialGradient>
          </defs>
          <rect x="2" y="2" width="28" height="28" rx="9" fill="#e60023" />
          <rect x="2" y="2" width="28" height="28" rx="9" fill={`url(#${gradId})`} />
          <path d="M5 9C5 5.5 7.5 3.5 11 3.5h10c2.2 0 4 .8 4.8 2" fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
          <path
            d="M16.2 7.5c-4.5 0-7.2 3-7.2 6.3 0 1.6.8 3.4 2.2 4 .2.1.4 0 .4-.2l.3-1.2c0-.1 0-.2-.1-.4-.4-.5-.7-1.2-.7-2.1 0-2.3 1.7-4.3 4.5-4.3 2.5 0 4.2 1.6 4.2 3.9 0 2.7-1.4 4.7-3.2 4.7-1 0-1.7-.8-1.5-1.8.3-1.2.9-2.5.9-3.4 0-.8-.4-1.5-1.2-1.5-1 0-1.9 1-1.9 2.5 0 .9.3 1.5.3 1.5l-1.2 5.4c-.3 1.5-.1 3.2 0 3.5 0 .1.1.1.2 0 .1-.1 1.5-1.8 1.9-3.3l.7-2.7c.5.8 1.5 1.5 2.7 1.5 3.5 0 6-3.2 6-7.3 0-3.7-3-6.6-7.4-6.6Z"
            fill="#ffffff"
          />
        </svg>
      );
    }
  }
};

/* Modern Solid Geometric Icons for Navigation (currentColor -> crisp solid white on crimson header) */
export const NavCartoonIcon: React.FC<{ label: string }> = ({ label }) => {
  switch (label) {
    case 'Classifieds':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M16 7V6a4 4 0 0 0-8 0v1H4.8a1.3 1.3 0 0 0-1.3 1.4l1.1 11.4A2.4 2.4 0 0 0 7 22h10a2.4 2.4 0 0 0 2.4-2.2l1.1-11.4A1.3 1.3 0 0 0 19.2 7H16Zm-6-1a2 2 0 1 1 4 0v1h-4V6Z" />
        </svg>
      );

    case 'ABOUT BAHRAIN':
      return (
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] shrink-0" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2.25c-4.14 0-7.5 3.31-7.5 7.4 0 5.08 6.13 11.06 6.84 11.73a.95.95 0 0 0 1.32 0c.71-.67 6.84-6.65 6.84-11.73 0-4.09-3.36-7.4-7.5-7.4Zm0 10.15a2.75 2.75 0 1 1 0-5.5 2.75 2.75 0 0 1 0 5.5Z" />
        </svg>
      );

    case 'Parenting':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12 21.15a1.2 1.2 0 0 1-.76-.27C6.2 16.75 2.5 13.3 2.5 8.85A5.35 5.35 0 0 1 7.85 3.5c1.73 0 3.31.83 4.15 2.13A5.02 5.02 0 0 1 16.15 3.5 5.35 5.35 0 0 1 21.5 8.85c0 4.45-3.7 7.9-8.74 12.03-.22.18-.49.27-.76.27Z" />
        </svg>
      );

    case 'Education':
      return (
        <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M11.6 3.3a1 1 0 0 1 .8 0l9.2 4.1a.8.8 0 0 1 0 1.46l-9.2 4.1a1 1 0 0 1-.8 0l-9.2-4.1a.8.8 0 0 1 0-1.46l9.2-4.1Z" />
          <path d="M5.5 11.7v4.1c0 1.9 2.9 3.7 6.5 3.7s6.5-1.8 6.5-3.7v-4.1l-5.7 2.54a2 2 0 0 1-1.6 0L5.5 11.7Z" />
          <path d="M21 10.2v5.4a.9.9 0 0 1-1.8 0v-4.6l1.8-.8Z" />
        </svg>
      );

    case 'Health & Beauty':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <path d="M12 2.4c.42 0 .79.26.94.66l1.46 3.94a4.5 4.5 0 0 0 2.6 2.6l3.94 1.46a1 1 0 0 1 0 1.88L17 14.4a4.5 4.5 0 0 0-2.6 2.6l-1.46 3.94a1 1 0 0 1-1.88 0L9.6 17A4.5 4.5 0 0 0 7 14.4l-3.94-1.46a1 1 0 0 1 0-1.88L7 9.6A4.5 4.5 0 0 0 9.6 7l1.46-3.94c.15-.4.52-.66.94-.66Z" />
        </svg>
      );

    case 'Things To Do':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M4.5 5.5A2.5 2.5 0 0 0 2 8v1.75a.75.75 0 0 0 .75.75 1.5 1.5 0 0 1 0 3 .75.75 0 0 0-.75.75V16a2.5 2.5 0 0 0 2.5 2.5h15A2.5 2.5 0 0 0 22 16v-1.75a.75.75 0 0 0-.75-.75 1.5 1.5 0 0 1 0-3 .75.75 0 0 0 .75-.75V8a2.5 2.5 0 0 0-2.5-2.5h-15Zm5.5 3.75a.75.75 0 0 1 .75.75v4a.75.75 0 0 1-1.5 0v-4a.75.75 0 0 1 .75-.75Z" />
        </svg>
      );

    case 'Community':
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 3C6.75 3 2.5 6.8 2.5 11.5c0 2.02.79 3.88 2.11 5.34-.22 1.48-.77 2.86-1.43 3.77a.6.6 0 0 0 .56.94c1.82-.22 3.63-.95 4.86-1.69 1.07.35 2.22.54 3.4.54 5.25 0 9.5-3.8 9.5-8.5S17.25 3 12 3Zm-3.6 9.5a1.15 1.15 0 1 0 0-2.3 1.15 1.15 0 0 0 0 2.3Zm3.6 0a1.15 1.15 0 1 0 0-2.3 1.15 1.15 0 0 0 0 2.3Zm3.6 0a1.15 1.15 0 1 0 0-2.3 1.15 1.15 0 0 0 0 2.3Z" />
        </svg>
      );

    case 'PlayGroups':
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-[17px] h-[17px] shrink-0" fill="currentColor" aria-hidden="true">
          <rect x="3" y="3" width="8" height="8" rx="2.2" />
          <rect x="13" y="3" width="8" height="8" rx="2.2" />
          <rect x="3" y="13" width="8" height="8" rx="2.2" />
          <rect x="13" y="13" width="8" height="8" rx="4" />
        </svg>
      );
  }
};

/* Animated Vector Divider between sections (Mestra-inspired flowing botanical/geometric seam + 3D gems) */
export const SectionVectorSeam: React.FC<{ variant?: 'green' | 'red' | 'orange' | 'purple' }> = ({
  variant = 'green',
}) => {
  const strokeColor =
    variant === 'red'
      ? '#cd0f41'
      : variant === 'orange'
      ? '#f99128'
      : variant === 'purple'
      ? '#8906a1'
      : '#a3cd39';

  return (
    <div className="relative w-full overflow-hidden h-8 flex items-center" aria-hidden="true">
      <svg viewBox="0 0 1220 32" className="w-full h-8" preserveAspectRatio="none">
        <line x1="0" y1="16" x2="1220" y2="16" stroke="#e2dfd6" strokeWidth="1" />
        <motion.path
          d="M30 16 Q 150 3 270 16 T 510 16 T 750 16 T 990 16 T 1190 16"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.8"
          className="mib-dash-flow"
          opacity="0.65"
        />
        <motion.g
          animate={{ y: [0, -2.5, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '220px 16px' }}
        >
          <circle cx="220" cy="16" r="5" fill={strokeColor} />
          <circle cx="218.5" cy="14.5" r="1.5" fill="#ffffff" opacity="0.7" />
        </motion.g>
        <motion.g
          animate={{ y: [0, 2.5, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3.4, delay: 0.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '610px 16px' }}
        >
          <circle cx="610" cy="16" r="5.5" fill="#f99128" />
          <circle cx="608.5" cy="14.5" r="1.7" fill="#ffffff" opacity="0.75" />
        </motion.g>
        <motion.g
          animate={{ y: [0, -2.5, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 3.2, delay: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '1000px 16px' }}
        >
          <circle cx="1000" cy="16" r="5" fill="#cd0f41" />
          <circle cx="998.5" cy="14.5" r="1.5" fill="#ffffff" opacity="0.7" />
        </motion.g>
      </svg>
    </div>
  );
};

/* Subtle animated vector pattern overlay inside cards */
export const CardVectorPattern: React.FC<{ color?: string }> = ({ color = '#cd0f41' }) => (
  <svg
    viewBox="0 0 220 120"
    className="pointer-events-none absolute top-0 right-0 w-32 h-20 opacity-[0.14]"
    aria-hidden="true"
  >
    <motion.path
      d="M220 0 Q 170 40 120 22 T 30 68"
      fill="none"
      stroke={color}
      strokeWidth="1.5"
      strokeDasharray="4 5"
      animate={{ pathOffset: [0, 1] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
    />
    <motion.g
      animate={{ scale: [1, 1.25, 1] }}
      transition={{ duration: 4, repeat: Infinity }}
      style={{ transformOrigin: '184px 24px' }}
    >
      <circle cx="184" cy="24" r="5" fill={color} />
      <circle cx="182.5" cy="22.5" r="1.6" fill="#ffffff" opacity="0.75" />
    </motion.g>
    <circle cx="152" cy="48" r="3" fill="#f99128" />
    <circle cx="118" cy="24" r="2.5" fill="#a3cd39" />
  </svg>
);

export const HeroAmbientOverlay: React.FC = () => {
  return (
    <svg
      viewBox="0 0 1440 760"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <motion.g
        initial={{ x: -30, opacity: 0.85 }}
        animate={{ x: [0, 56, 0], y: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M910 116c7-7 16-7 22 0 6-7 15-7 22 0"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M954 138c5-5 11-5 16 0 5-5 11-5 16 0"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </motion.g>

      <motion.circle
        cx="1260"
        cy="120"
        r="52"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.5"
        strokeDasharray="5 7"
        opacity="0.5"
        animate={{ rotate: 360 }}
        transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '1260px 120px' }}
      />

      <motion.g
        animate={{ x: [0, 28, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        opacity="0.38"
      >
        <path
          d="M1110 88h82a16 16 0 0 0 0-32 24 24 0 0 0-46-6 18 18 0 0 0-36 38Z"
          fill="#ffffff"
        />
      </motion.g>
    </svg>
  );
};

export const PeekIllustration: React.FC = () => {
  return (
    <motion.svg
      viewBox="0 0 160 92"
      className="w-28 sm:w-32 h-auto select-none"
      aria-hidden="true"
      initial={{ y: 10, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
    >
      <motion.g
        animate={{ y: [0, -3.5, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d="M64 26c-6-12-16-16-23-13 5 6 7 12 7 17"
          fill="#f99128"
          stroke="#1f2421"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M72 22c-2-13-10-19-17-18 4 7 5 13 4 19"
          fill="#cd0f41"
          stroke="#1f2421"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M42 86c0-28 16-54 40-54s40 26 40 54Z"
          fill="#ffffff"
          stroke="#1f2421"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M49 74c5-17 16-24 24-21 5 2 8 11 4 21"
          fill="#a3cd39"
          stroke="#1f2421"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <motion.g
          animate={{ scaleY: [1, 1, 0.1, 1, 1] }}
          transition={{ duration: 4.8, repeat: Infinity, times: [0, 0.85, 0.9, 0.95, 1] }}
          style={{ transformOrigin: '82px 52px' }}
        >
          <circle cx="74" cy="52" r="2.7" fill="#1f2421" />
          <circle cx="91" cy="52" r="2.7" fill="#1f2421" />
        </motion.g>
        <circle cx="67" cy="58" r="3.2" fill="#fdecf0" stroke="#cd0f41" strokeWidth="0.7" />
        <circle cx="98" cy="58" r="3.2" fill="#fdecf0" stroke="#cd0f41" strokeWidth="0.7" />
        <path
          d="M79 58c2 3 5 3 7 0"
          fill="none"
          stroke="#1f2421"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <ellipse cx="56" cy="86" rx="8" ry="4.5" fill="#faf9f5" stroke="#1f2421" strokeWidth="1.6" />
        <ellipse cx="108" cy="86" rx="8" ry="4.5" fill="#faf9f5" stroke="#1f2421" strokeWidth="1.6" />
      </motion.g>
    </motion.svg>
  );
};

interface GuideStageProps {
  guideId: string;
  img: string;
  title: string;
}

export const GuideStageIllustration: React.FC<GuideStageProps> = ({ guideId, img, title }) => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <svg
        viewBox="0 0 540 360"
        className="pointer-events-none hidden sm:block absolute -inset-4 w-[calc(100%+32px)] h-[calc(100%+32px)] opacity-45"
        aria-hidden="true"
      >
        <motion.rect
          x="16"
          y="16"
          width="508"
          height="328"
          rx="26"
          fill="none"
          stroke="#cfc9bc"
          strokeWidth="1.4"
          className="mib-dash-flow"
        />
        <motion.circle
          cx="496"
          cy="34"
          r="13"
          fill="#a3cd39"
          opacity="0.45"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ duration: 4, repeat: Infinity }}
          style={{ transformOrigin: '496px 34px' }}
        />
      </svg>

      <motion.div
        key={guideId}
        initial={{ opacity: 0, y: 10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.2, 0.7, 0.2, 1] }}
        className="relative w-full max-w-[520px] rounded-2xl border border-[var(--mib-line)] bg-[var(--mib-card)] p-3 shadow-[0_14px_32px_-20px_rgba(31,36,33,0.22)]"
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--mib-sunk)]">
          <img
            src={img}
            alt={title}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1f2421]/15 via-transparent to-transparent" />
        </div>

        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.16, duration: 0.35 }}
          className="absolute -bottom-4 right-2 sm:-right-4 rounded-xl border border-[var(--mib-line-2)] bg-[var(--mib-card)] px-3 py-2 sm:px-3.5 sm:py-2.5 shadow-md flex items-center gap-2.5 sm:gap-3"
        >
          {guideId === 'ask-doctor' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="#fdecf0" stroke="#cd0f41" strokeWidth="1.4" />
              <motion.path
                d="M9 21h5l3-6 4 11 3-7h7"
                fill="none"
                stroke="#cd0f41"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
              />
            </svg>
          )}
          {guideId === 'birth-certificate' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
              <rect x="7" y="6" width="26" height="28" rx="4" fill="#f0f7dc" stroke="#5a7b0b" strokeWidth="1.4" />
              <path d="M13 14h14M13 20h10" stroke="#1f2421" strokeWidth="1.5" strokeLinecap="round" />
              <motion.circle
                cx="26"
                cy="26"
                r="5"
                fill="#f99128"
                stroke="#1f2421"
                strokeWidth="1.2"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.2, repeat: Infinity }}
              />
            </svg>
          )}
          {guideId === 'preparing-school' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
              <circle cx="20" cy="20" r="18" fill="#e3f7f4" stroke="#1c9a86" strokeWidth="1.4" />
              <motion.path
                d="M12 24l8-11 8 11H12Z"
                fill="#f99128"
                stroke="#1f2421"
                strokeWidth="1.4"
                strokeLinejoin="round"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              />
              <path d="M10 26h20" stroke="#1f2421" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          )}
          {guideId === 'moving-bahrain' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
              <circle cx="20" cy="20" r="17" fill="#fef2e4" stroke="#f99128" strokeWidth="1.4" />
              <motion.g
                animate={{ rotate: [0, 18, -12, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                style={{ transformOrigin: '20px 20px' }}
              >
                <polygon points="20,9 24,20 20,31 16,20" fill="#cd0f41" stroke="#1f2421" strokeWidth="1.2" />
              </motion.g>
            </svg>
          )}
          {guideId === 'after-school' && (
            <svg viewBox="0 0 40 40" className="w-9 h-9 shrink-0" aria-hidden="true">
              <rect x="6" y="18" width="12" height="12" rx="2.5" fill="#a3cd39" stroke="#1f2421" strokeWidth="1.3" />
              <motion.rect
                x="21"
                y="10"
                width="13"
                height="13"
                rx="2.5"
                fill="#8906a1"
                stroke="#1f2421"
                strokeWidth="1.3"
                animate={{ y: [10, 7, 10] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <circle cx="27.5" cy="28" r="4" fill="#f99128" stroke="#1f2421" strokeWidth="1.2" />
            </svg>
          )}
          <div className="pr-1">
            <div className="m-mono text-[11px] text-[var(--mib-muted)]">Mums in Bahrain</div>
            <div className="text-xs font-semibold text-[var(--mib-ink)] max-w-[165px] truncate">{title}</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export const ToolsVectorArt: React.FC = () => {
  return (
    <svg viewBox="0 0 280 120" className="w-full h-auto" aria-hidden="true">
      <rect x="8" y="8" width="264" height="104" rx="12" fill="#faf9f5" stroke="#e2dfd6" strokeWidth="1.2" />
      <path d="M24 92h232" stroke="#cfc9bc" strokeWidth="1.2" className="mib-dash-flow" />
      <motion.g
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="28" y="24" width="66" height="54" rx="8" fill="#ffffff" stroke="#1f2421" strokeWidth="1.4" />
        <path d="M38 40h40M38 52h32M38 64h22" stroke="#5a7b0b" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="78" cy="36" r="5" fill="#a3cd39" />
      </motion.g>
      <motion.g
        animate={{ y: [0, 3, 0] }}
        transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="108" y="22" width="66" height="58" rx="8" fill="#ffffff" stroke="#1f2421" strokeWidth="1.4" />
        <rect x="118" y="32" width="46" height="14" rx="4" fill="#fdecf0" />
        <circle cx="128" cy="60" r="7" fill="#cd0f41" />
        <path d="M142 58h20M142 66h14" stroke="#1f2421" strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>
      <motion.g
        animate={{ y: [0, -2.5, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <rect x="188" y="26" width="64" height="52" rx="8" fill="#ffffff" stroke="#1f2421" strokeWidth="1.4" />
        <circle cx="220" cy="48" r="13" fill="#fef2e4" stroke="#f99128" strokeWidth="1.5" />
        <path d="M215 48l3.5 3.5 7-7" fill="none" stroke="#cd0f41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
};

export const RecipesVectorBadge: React.FC = () => (
  <svg viewBox="0 0 80 32" className="w-16 h-6 shrink-0" aria-hidden="true">
    <motion.path
      d="M18 18c0-6 4-8 2-13M30 18c0-6 4-8 2-13M42 18c0-6 4-8 2-13"
      fill="none"
      stroke="#f99128"
      strokeWidth="1.6"
      strokeLinecap="round"
      animate={{ y: [0, -2, 0], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2.8, repeat: Infinity }}
    />
    <path d="M12 22h38a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4Z" fill="#cd0f41" />
  </svg>
);

export const FooterHorizonIllustration: React.FC = () => {
  return (
    <div className="relative z-10 w-full overflow-hidden bg-[var(--mib-paper)]">
      <div className="relative w-full h-[270px] sm:h-[420px] lg:h-[500px]">
        <motion.img
          src="/assets/aistudio/playground_2_b14dbaa7.jpg"
          alt="Mums in Bahrain"
          className="h-full w-full object-cover object-center"
          initial={{ scale: 1.04 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
        />

        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-20 sm:h-36"
          style={{
            background:
              'linear-gradient(180deg, var(--mib-paper) 0%, rgba(250,249,245,0.65) 45%, rgba(250,249,245,0) 100%)',
          }}
        />

        <svg
          viewBox="0 0 1440 420"
          className="pointer-events-none absolute inset-0 w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <motion.g
            animate={{ x: [0, 42, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.72"
          >
            <path
              d="M200 94h88a16 16 0 0 0 0-32 24 24 0 0 0-48-6 18 18 0 0 0-40 38Z"
              fill="#ffffff"
            />
          </motion.g>
          <motion.g
            animate={{ x: [0, -36, 0], y: [0, -6, 0] }}
            transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
            opacity="0.85"
          >
            <path
              d="M1080 104c6-6 14-6 20 0 6-6 14-6 20 0"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M1126 124c4-4 10-4 14 0 4-4 10-4 14 0"
              fill="none"
              stroke="#ffffff"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.g>
          <motion.circle
            cx="720"
            cy="88"
            r="22"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.4"
            strokeDasharray="4 6"
            opacity="0.55"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '720px 88px' }}
          />
        </svg>

        {/* Animated 3D Mother & Toddler Cutouts on the Footer Horizon */}
        <div className="pointer-events-none absolute inset-x-0 bottom-4 sm:bottom-8 z-20 max-w-[1260px] mx-auto px-4 sm:px-8 flex items-end justify-start">
          <div className="pointer-events-auto relative flex items-end -space-x-5 sm:-space-x-8 pl-1 sm:pl-6">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative z-20 flex flex-col items-center shrink-0"
            >
              <motion.img
                src="/assets/mib/toddler-cutout.png"
                alt="Mums in Bahrain"
                animate={{ y: [0, -8, 0], rotate: [-1.8, 1.8, -1.8] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.07, rotate: 4 }}
                className="h-[130px] sm:h-[215px] lg:h-[255px] w-auto object-contain drop-shadow-[0_14px_18px_rgba(31,36,33,0.32)] select-none cursor-pointer"
              />
              <div className="h-2.5 w-16 sm:w-24 -mt-1 rounded-full bg-[#1f2421]/28 blur-[4px]" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
              className="relative z-10 flex flex-col items-center shrink-0"
            >
              <motion.img
                src="/assets/mib/mother-cutout.png"
                alt="Mums in Bahrain"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.05, y: -7 }}
                className="h-[210px] sm:h-[345px] lg:h-[405px] w-auto object-contain drop-shadow-[0_18px_24px_rgba(31,36,33,0.32)] select-none cursor-pointer"
              />
              <div className="h-2.5 w-16 sm:w-24 -mt-1 rounded-full bg-[#1f2421]/30 blur-[4px]" />
            </motion.div>
          </div>
        </div>

        <svg
          viewBox="0 0 1440 72"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 w-full h-10 sm:h-14 block"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0 32 Q180 2 360 32 T720 32 T1080 32 T1440 32 L1440 72 L0 72 Z"
            fill="#cd0f41"
          />
        </svg>
      </div>
    </div>
  );
};
