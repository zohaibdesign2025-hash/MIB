import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import {
  TOP_SLIDER_BANNERS,
  PARTNER_BANNERS,
  ENTERTAINMENT_CARDS,
} from '../data/mibContent';
import { HeroAmbientOverlay, CardVectorPattern } from './Illustrations';
import { SafeImage } from './SafeImage';
import type { ModalPayload } from './PreviewModal';

interface HeroPlateProps {
  onOpenModal: (payload: ModalPayload) => void;
}

const HERO_BACKDROP_SLIDES = [
  '/assets/aistudio/Mums_in_Bahrain_Playground_Fun_c8fce6d5.png',
  '/assets/aistudio/Wholesome_Parenting_Storytime-1_4e50e087.png',
  '/assets/aistudio/Cheerful_Outdoor_Learning_Adventure-1_685e7bf5.png',
  '/assets/aistudio/Community_Stronger_Together_a5135608.png',
];

export const HeroPlate: React.FC<HeroPlateProps> = ({ onOpenModal }) => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [heroBgIdx, setHeroBgIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % TOP_SLIDER_BANNERS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroBgIdx((prev) => (prev + 1) % HERO_BACKDROP_SLIDES.length);
    }, 5200);
    return () => clearInterval(heroTimer);
  }, []);

  const currentSlide = TOP_SLIDER_BANNERS[slideIdx];
  const verticalLeftAd = PARTNER_BANNERS[0]; // 120x600 vertical skyscraper
  const rectRightAd = PARTNER_BANNERS[1]; // 350x250 rectangle

  return (
    <section id="top" className="relative pt-4 sm:pt-8 pb-10 sm:pb-16 z-10">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
        {/* Top Layout: Vertical Left Skyscraper Ad (120x600) + Mestra Painted Hero Plate */}
        <div className="flex flex-col xl:flex-row gap-5 items-stretch">
          {/* Exact Vertical Skyscraper Advert Rail (120x600) */}
          <aside className="hidden xl:flex flex-col items-center justify-start shrink-0 w-[136px] rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-2 shadow-sm">
            <a
              href={verticalLeftAd.href}
              target="_blank"
              rel="noreferrer"
              className="block w-[120px] h-[600px] overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-sunk)] hover:opacity-95 transition-opacity"
            >
              <SafeImage
                src={verticalLeftAd.img}
                alt={verticalLeftAd.alt}
                className="w-[120px] h-[600px] object-cover"
              />
            </a>
          </aside>

          {/* Main Painted Hero Plate (Mobile: Separate Cards; Desktop lg+: Unified Full-Bleed Stage) */}
          <div className="flex-1 min-w-0 flex flex-col gap-4 lg:block lg:relative lg:overflow-hidden lg:rounded-[24px] lg:border lg:border-[var(--mib-line)] lg:bg-[#f4efe4] lg:shadow-[0_24px_60px_-30px_rgba(31,36,33,0.26)]">
            <div className="flex flex-col gap-4 lg:relative lg:min-h-[600px] lg:grid lg:grid-cols-12 lg:gap-0 items-stretch">
              {/* Animated Hero Backdrop Slider (Separate uniform rounded-[20px] 16:9 card on mobile; full-bleed on lg+) */}
              <div className="relative w-full aspect-[16/9] shrink-0 overflow-hidden rounded-[20px] border border-[var(--mib-line)] bg-[#f4efe4] shadow-[0_14px_30px_-18px_rgba(31,36,33,0.22)] lg:aspect-auto lg:rounded-none lg:border-0 lg:shadow-none lg:absolute lg:inset-0">
                <AnimatePresence mode="sync">
                  <motion.img
                    key={HERO_BACKDROP_SLIDES[heroBgIdx]}
                    src={HERO_BACKDROP_SLIDES[heroBgIdx]}
                    alt="Mums in Bahrain"
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.9, ease: 'easeInOut' },
                      scale: { duration: 5.4, ease: 'easeOut' },
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-center"
                  />
                </AnimatePresence>
                <div className="pointer-events-none hidden lg:block absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1f2421]/22 via-transparent to-transparent" />
                <HeroAmbientOverlay />
              </div>

              {/* Mobile: Separate Cards (1. Newsletter -> 2. Top Slider -> 3. RBH Ad) | Desktop: Overlaid Bottom Row */}
              <div className="relative z-10 flex flex-col gap-4 lg:contents">
                {/* 1. Newsletter Form */}
                <div className="lg:col-span-6 lg:p-8 xl:p-9 flex flex-col justify-end min-w-0">
                  {/* Exact Newsletter Form from section.top */}
                  <div className="rounded-[20px] border border-[var(--mib-line)] lg:border-white/85 bg-[var(--mib-card)] lg:bg-[var(--mib-card)]/96 lg:backdrop-blur-sm p-4 sm:p-5 shadow-[0_12px_30px_-16px_rgba(31,36,33,0.16)] w-full lg:max-w-[440px]">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        if (newsletterEmail.trim()) {
                          setNewsletterDone(true);
                        }
                      }}
                      className="space-y-3"
                    >
                      <label
                        htmlFor="useremail"
                        className="block text-sm font-semibold text-[var(--mib-ink)]"
                      >
                        Sign up for our newsletter
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2">
                        <input
                          id="useremail"
                          type="email"
                          required
                          value={newsletterEmail}
                          onChange={(e) => {
                            setNewsletterEmail(e.target.value);
                            setNewsletterDone(false);
                          }}
                          placeholder="Email address"
                          className="flex-1 h-10 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-paper)] px-3.5 text-sm text-[var(--mib-ink)] focus:outline-none focus:border-[var(--mib-red)]"
                        />
                        <button
                          type="submit"
                          className="h-10 px-5 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium hover:bg-[var(--mib-red-dark)] transition-colors whitespace-nowrap shrink-0"
                        >
                          Sign Up
                        </button>
                      </div>
                      {newsletterDone ? (
                        <div className="flex items-center gap-2 text-xs font-medium text-[var(--mib-green-deep)]">
                          <Check className="w-4 h-4 shrink-0" />
                          <span>
                            Get a Purple Card 20% off when u sign up for Monthly Email Newsletter.
                          </span>
                        </div>
                      ) : (
                        <span className="block text-xs text-[var(--mib-muted)] leading-snug">
                          Get a Purple Card 20% off when u sign up for Monthly Email Newsletter.
                        </span>
                      )}
                    </form>
                  </div>
                </div>

                {/* 2. Top Slider + 3. Exact 350x250 Right Advert */}
                <div className="lg:col-span-6 lg:p-7 xl:p-9 flex flex-col items-stretch lg:items-end justify-end gap-4 min-w-0">
                  <div className="w-full lg:max-w-[390px] rounded-[20px] border border-[var(--mib-line)] lg:border-white/85 bg-[var(--mib-card)] lg:bg-[var(--mib-card)]/96 lg:backdrop-blur-sm p-2.5 shadow-sm lg:shadow-xl">
                    <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-white">
                      <AnimatePresence mode="wait">
                        <motion.a
                          key={currentSlide.img}
                          href={
                            currentSlide.href.startsWith('http')
                              ? currentSlide.href
                              : `https://www.mumsinbahrain.net${currentSlide.href}`
                          }
                          target="_blank"
                          rel="noreferrer"
                          initial={{ opacity: 0, scale: 1.02 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="block h-full w-full"
                        >
                          <SafeImage
                            src={currentSlide.img}
                            alt={currentSlide.alt}
                            className="h-full w-full object-contain"
                            fallbackLabel={currentSlide.alt}
                          />
                        </motion.a>
                      </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between pt-2 px-1">
                      <span className="m-mono text-[11px] text-[var(--mib-muted)]">
                        0{slideIdx + 1} / 0{TOP_SLIDER_BANNERS.length}
                      </span>

                      <div className="flex items-center gap-1.5">
                        {TOP_SLIDER_BANNERS.map((s, idx) => (
                          <button
                            key={s.img}
                            type="button"
                            onClick={() => setSlideIdx(idx)}
                            aria-label={s.alt}
                            className={`h-2 rounded-full transition-all ${
                              idx === slideIdx
                                ? 'w-5 bg-[var(--mib-red)]'
                                : 'w-2 bg-[var(--mib-line-2)] hover:bg-[var(--mib-muted)]'
                            }`}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx(
                              (prev) =>
                                (prev - 1 + TOP_SLIDER_BANNERS.length) % TOP_SLIDER_BANNERS.length
                            )
                          }
                          aria-label="Previous slide"
                          className="h-8 w-8 lg:h-7 lg:w-7 rounded-lg border border-[var(--mib-line)] bg-[var(--mib-paper)] flex items-center justify-center text-[var(--mib-ink)] hover:border-[var(--mib-ink)] transition-colors"
                        >
                          <ChevronLeft className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIdx((prev) => (prev + 1) % TOP_SLIDER_BANNERS.length)
                          }
                          aria-label="Next slide"
                          className="h-8 w-8 lg:h-7 lg:w-7 rounded-lg border border-[var(--mib-line)] bg-[var(--mib-paper)] flex items-center justify-center text-[var(--mib-ink)] hover:border-[var(--mib-ink)] transition-colors"
                        >
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Natural 350x250 Right Advert Slot */}
                  <a
                    href={rectRightAd.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full max-w-[350px] mx-auto lg:mx-0 aspect-[350/250] rounded-[20px] overflow-hidden border border-[var(--mib-line)] lg:border-white/85 bg-[var(--mib-card)] lg:bg-[var(--mib-card)]/96 p-2 hover:border-[var(--mib-red)] transition-colors shadow-sm lg:shadow-lg"
                  >
                    <SafeImage
                      src={rectRightAd.img}
                      alt={rectRightAd.alt}
                      className="w-full h-full object-contain rounded-xl"
                      fallbackLabel={rectRightAd.alt}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Entertainment Spotlight Row (Horizontal snap scroller on mobile peeking next box, 3-col grid on md+) */}
        <div
          id="top-showcase"
          className="mt-5 sm:mt-6 flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3"
        >
          {ENTERTAINMENT_CARDS.map((card, i) => {
            const tintBg =
              i === 0
                ? 'bg-[var(--mib-green-soft)]'
                : i === 1
                ? 'bg-[var(--mib-orange-soft)]'
                : 'bg-[var(--mib-purple-soft)]';
            const accentText =
              i === 0
                ? 'text-[var(--mib-green-deep)]'
                : i === 1
                ? 'text-[#a35305]'
                : 'text-[var(--mib-purple)]';
            const flourishColor = i === 0 ? '#5a7b0b' : i === 1 ? '#f99128' : '#8906a1';

            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
                className={`relative overflow-hidden group shrink-0 w-[70vw] sm:w-[300px] md:w-auto snap-start rounded-[20px] ${tintBg} border border-[var(--mib-line)] p-4 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-24px_rgba(31,36,33,0.3)] transition-all`}
              >
                <CardVectorPattern color={flourishColor} />
                <div className="relative z-10 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-card)]">
                  <SafeImage
                    src={card.img}
                    fallbackSrc={card.originalImg}
                    alt={card.title}
                    className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    fallbackLabel={card.title}
                  />
                </div>
                <div className="relative z-10 flex items-center justify-between px-1">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'article',
                        title: card.title,
                        img: card.img,
                        href: card.href,
                      })
                    }
                    className={`m-serif text-xl font-medium ${accentText} hover:underline text-left`}
                  >
                    {card.title}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenModal({
                        type: 'article',
                        title: card.title,
                        img: card.img,
                        href: card.href,
                      })
                    }
                    aria-label={card.title}
                    className={`h-9 w-9 rounded-full bg-[var(--mib-card)] border border-[var(--mib-line)] flex items-center justify-center ${accentText} group-hover:translate-x-0.5 transition-transform`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
