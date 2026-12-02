import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, RotateCcw, Share2 } from 'lucide-react';
import { CATEGORY_GUIDES } from '../data/mibContent';
import { GuideStageIllustration, SectionVectorSeam } from './Illustrations';
import type { ModalPayload } from './PreviewModal';

interface GuidesShowcaseProps {
  onOpenModal: (payload: ModalPayload) => void;
}

export const GuidesShowcase: React.FC<GuidesShowcaseProps> = ({ onOpenModal }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [replayKey, setReplayKey] = useState(0);

  const activeGuide = CATEGORY_GUIDES[activeIdx];

  return (
    <section
      id="guides"
      className="relative z-10 py-10 sm:py-20"
      aria-label="Guides"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
        <div className="mb-6 sm:mb-10">
          <SectionVectorSeam variant="green" />
        </div>
        {/* Mestra s-stabs Tab Rail */}
        <div
          role="tablist"
          aria-label="Mums in Bahrain Guides"
          className="flex items-center gap-5 sm:gap-8 border-b border-[var(--mib-line)] overflow-x-auto no-scrollbar mb-6 sm:mb-8"
        >
          {CATEGORY_GUIDES.map((g, idx) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={g.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIdx(idx)}
                className={`relative pb-3.5 pt-2 text-[15px] sm:text-[17px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isSelected
                    ? 'text-[var(--mib-red)]'
                    : 'text-[var(--mib-muted)] hover:text-[var(--mib-ink)]'
                }`}
              >
                {g.title}
                {isSelected && (
                  <motion.span
                    layoutId="guide-tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--mib-red)] rounded-full"
                    transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mestra s-spanel Dot-Matrix Stage */}
        <div className="relative s-dot-canvas rounded-[24px] border border-[var(--mib-line)] p-5 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center lg:min-h-[380px]">
          <div className="lg:col-span-5 space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeGuide.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <span className="m-mono text-xs text-[var(--mib-muted)] block tabular-nums">
                  0{activeIdx + 1} / 0{CATEGORY_GUIDES.length}
                </span>
                <h2 className="m-d2 text-[var(--mib-ink)]">{activeGuide.title}</h2>
                <p className="text-[16px] leading-relaxed text-[var(--mib-ink-2)]">
                  {activeGuide.description}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'article',
                        title: activeGuide.title,
                        body: activeGuide.description,
                        img: activeGuide.img,
                        href: activeGuide.href,
                      })
                    }
                    className="h-10 px-5 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[var(--mib-red-dark)] transition-colors"
                  >
                    <span>Readmore</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'share',
                        title: activeGuide.title,
                        subtitle: 'Share',
                        href: activeGuide.href,
                      })
                    }
                    className="h-10 px-4 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-card)] text-sm font-medium text-[var(--mib-ink-2)] inline-flex items-center gap-2 hover:border-[var(--mib-ink)] hover:text-[var(--mib-ink)] transition-colors"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Share</span>
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="lg:col-span-7 relative">
            <GuideStageIllustration
              key={`${activeGuide.id}-${replayKey}`}
              guideId={activeGuide.id}
              img={activeGuide.img}
              title={activeGuide.title}
            />

            <button
              type="button"
              onClick={() => setReplayKey((k) => k + 1)}
              aria-label="Replay"
              className="mt-8 ml-auto flex items-center gap-1.5 rounded-full border border-[var(--mib-line-2)] bg-[var(--mib-card)] px-3 py-1 text-xs font-medium text-[var(--mib-ink-2)] hover:border-[var(--mib-ink)] hover:text-[var(--mib-ink)] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>0{activeIdx + 1}</span>
            </button>
          </div>
        </div>

        {/* All 5 Exact Guide Cards (Horizontal snap scroller on mobile, grid on md+) */}
        <div className="mt-6 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_GUIDES.map((g, idx) => {
            const isSelected = idx === activeIdx;
            const guideTints = [
              { bg: 'bg-[#fdecf0]/75', border: 'border-[#cd0f41]', ring: 'hover:border-[#cd0f41]/55' },
              { bg: 'bg-[#f0f7dc]/85', border: 'border-[#5a7b0b]', ring: 'hover:border-[#5a7b0b]/55' },
              { bg: 'bg-[#e3f7f4]/80', border: 'border-[#1c9a86]', ring: 'hover:border-[#1c9a86]/55' },
              { bg: 'bg-[#fef2e4]/85', border: 'border-[#f99128]', ring: 'hover:border-[#f99128]/55' },
              { bg: 'bg-[#f6e8f9]/80', border: 'border-[#8906a1]', ring: 'hover:border-[#8906a1]/55' },
            ];
            const tint = guideTints[idx % guideTints.length];
            return (
              <article
                key={g.id}
                onClick={() => setActiveIdx(idx)}
                className={`cursor-pointer shrink-0 w-[72vw] sm:w-[280px] md:w-auto snap-start rounded-[16px] border p-4 flex flex-col justify-between transition-all hover:-translate-y-0.5 ${
                  isSelected
                    ? `${tint.bg} ${tint.border} shadow-md`
                    : `border-[var(--mib-line)] bg-[var(--mib-card)]/90 ${tint.ring}`
                }`}
              >
                <div>
                  <h2 className="m-serif text-[16px] font-medium text-[var(--mib-ink)] mb-1.5">
                    {g.title}
                  </h2>
                  <p className="text-[12.5px] leading-relaxed text-[var(--mib-muted)]">
                    {g.description}
                  </p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-[var(--mib-line)] flex items-center justify-between text-xs font-medium">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal({
                        type: 'article',
                        title: g.title,
                        body: g.description,
                        img: g.img,
                        href: g.href,
                      });
                    }}
                    className="text-[var(--mib-red)] hover:underline"
                  >
                    Readmore
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal({
                        type: 'share',
                        title: g.title,
                        subtitle: 'Share',
                        href: g.href,
                      });
                    }}
                    className="text-[var(--mib-muted)] hover:text-[var(--mib-ink)]"
                  >
                    Share
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
