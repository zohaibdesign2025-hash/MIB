/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroPlate } from './components/HeroPlate';
import { ClassifiedsSection } from './components/ClassifiedsSection';
import { GuidesShowcase } from './components/GuidesShowcase';
import { DiscoverySections } from './components/DiscoverySections';
import { Footer } from './components/Footer';
import { PreviewModal, ModalPayload } from './components/PreviewModal';
import { GlobalAnimatedPatterns } from './components/Illustrations';
import { Preloader } from './components/Preloader';

export default function App() {
  const [modal, setModal] = useState<ModalPayload | null>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loading, setLoading] = useState(true);

  const handlePreloaderFinish = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col bg-[var(--mib-paper)] text-[var(--mib-ink)]">
      <AnimatePresence>
        {loading && <Preloader key="mib-preloader" onFinish={handlePreloaderFinish} />}
      </AnimatePresence>
      <GlobalAnimatedPatterns />
      <Navbar onOpenModal={setModal} />

      <main className="relative z-10 flex-1">
        <HeroPlate onOpenModal={setModal} />
        <ClassifiedsSection onOpenModal={setModal} />
        <GuidesShowcase onOpenModal={setModal} />
        <DiscoverySections onOpenModal={setModal} />
      </main>

      <Footer />

      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className="fixed bottom-5 right-5 z-30 h-11 w-11 rounded-full border border-[var(--mib-line-2)] bg-[var(--mib-card)] text-[var(--mib-ink)] shadow-lg flex items-center justify-center hover:border-[var(--mib-red)] hover:text-[var(--mib-red)] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      <PreviewModal modal={modal} onClose={() => setModal(null)} />
    </div>
  );
}
