import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { CLASSIFIEDS_ITEMS } from '../data/mibContent';
import { SafeImage } from './SafeImage';
import { SectionVectorSeam, CardVectorPattern } from './Illustrations';
import type { ModalPayload } from './PreviewModal';

interface ClassifiedsSectionProps {
  onOpenModal: (payload: ModalPayload) => void;
}

export const ClassifiedsSection: React.FC<ClassifiedsSectionProps> = ({ onOpenModal }) => {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollTrack = (dir: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section
      id="classifieds"
      className="relative z-10 mib-animated-pattern py-10 sm:py-20"
      aria-labelledby="classifieds-title"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
        <div className="mb-6 sm:mb-10">
          <SectionVectorSeam variant="red" />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h1 id="classifieds-title" className="m-d2 text-[var(--mib-ink)]">
              Classifieds
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.mumsinbahrain.net/classified"
              target="_blank"
              rel="noreferrer"
              className="s-tlink text-sm whitespace-nowrap"
            >
              <span>View All</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'post-ad',
                  title: 'Post A Free Ad',
                  subtitle: 'Classifieds',
                  body: 'Mums in Bahrain Classifieds',
                  href: '/post-your-ad',
                })
              }
              className="h-9 px-4 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium inline-flex items-center gap-1.5 hover:bg-[var(--mib-red-dark)] transition-colors whitespace-nowrap shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Post A Free Ad</span>
            </button>

            <div className="flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={() => scrollTrack(-1)}
                aria-label="Scroll left"
                className="h-9 w-9 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-card)] flex items-center justify-center text-[var(--mib-ink)] hover:border-[var(--mib-ink)] transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(1)}
                aria-label="Scroll right"
                className="h-9 w-9 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-card)] flex items-center justify-center text-[var(--mib-ink)] hover:border-[var(--mib-ink)] transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Mestra-style Hairline Horizontal Track */}
        <div
          ref={trackRef}
          className="flex gap-3.5 sm:gap-4 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 pb-4 snap-x snap-mandatory"
        >
          {CLASSIFIEDS_ITEMS.map((item, idx) => {
            const vectorColors = ['#cd0f41', '#a3cd39', '#f99128', '#1c9a86', '#8906a1'];
            return (
              <motion.article
                key={`${item.href}-${idx}`}
                whileHover={{ y: -4 }}
                className="relative overflow-hidden snap-start shrink-0 w-[68vw] sm:w-[250px] rounded-[18px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-3 flex flex-col justify-between hover:border-[var(--mib-red)]/55 hover:shadow-[0_16px_30px_-18px_rgba(205,15,65,0.28)] transition-all group"
              >
                <CardVectorPattern color={vectorColors[idx % vectorColors.length]} />
                <div className="relative z-10">
                <button
                  type="button"
                  onClick={() =>
                    onOpenModal({
                      type: 'classified',
                      title: item.title,
                      subtitle: 'Classifieds',
                      body: item.desc,
                      img: item.img || undefined,
                      href: item.href,
                    })
                  }
                  className="block w-full aspect-[243/148] overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-sunk)] mb-3 text-left"
                >
                  <SafeImage
                    src={item.img}
                    alt={item.title}
                    fallbackLabel={item.title}
                    className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </button>
                <h2 className="m-serif text-[16px] font-medium text-[var(--mib-ink)] leading-snug mb-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'classified',
                        title: item.title,
                        subtitle: 'Classifieds',
                        body: item.desc,
                        img: item.img || undefined,
                        href: item.href,
                      })
                    }
                    className="hover:text-[var(--mib-red)] transition-colors text-left"
                  >
                    {item.title}
                  </button>
                </h2>
                <p className="text-[13px] text-[var(--mib-muted)] leading-relaxed line-clamp-2">
                  {item.desc}
                </p>
              </div>
            </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
