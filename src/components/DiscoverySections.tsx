import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Phone, Mail, Plus, Minus } from 'lucide-react';
import {
  MORE_CARDS,
  HAVE_YOU_SEEN_CARDS,
  RECIPES_ITEMS,
  EVENT_TABS,
  MOTHER_STORIES,
  DIRECTORY_GETTING_AROUND,
  DIRECTORY_ACTIVITIES,
} from '../data/mibContent';
import {
  PeekIllustration,
  ToolsVectorArt,
  SectionVectorSeam,
  CardVectorPattern,
  RecipesVectorBadge,
} from './Illustrations';
import { SafeImage } from './SafeImage';
import type { ModalPayload } from './PreviewModal';

interface DiscoverySectionsProps {
  onOpenModal: (payload: ModalPayload) => void;
}

export const DiscoverySections: React.FC<DiscoverySectionsProps> = ({ onOpenModal }) => {
  const [activeEventTab, setActiveEventTab] = useState(EVENT_TABS[0].id);
  const [showMoreDirectory, setShowMoreDirectory] = useState(false);

  const currentTab = EVENT_TABS.find((t) => t.id === activeEventTab) || EVENT_TABS[0];

  return (
    <>
      {/* 1. MORE (Horizontal snap scroller on mobile, 4-column s-wcard grid on md+) */}
      <section className="relative z-10 mib-animated-pattern py-10 sm:py-20" aria-labelledby="more-title">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="mb-6 sm:mb-10">
            <SectionVectorSeam variant="orange" />
          </div>
          <div className="mb-6 sm:mb-8">
            <h1 id="more-title" className="m-d2 text-[var(--mib-ink)]">
              More
            </h1>
          </div>
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {MORE_CARDS.map((card, i) => {
              const tints = [
                'bg-[var(--mib-green-soft)]',
                'bg-[#e8f0f8]',
                'bg-[var(--mib-orange-soft)]',
                'bg-[var(--mib-red-soft)]',
              ];
              const flourishColors = ['#5a7b0b', '#2a6489', '#f99128', '#cd0f41'];
              return (
                <motion.a
                  key={card.href}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3 }}
                  className={`relative overflow-hidden group shrink-0 w-[70vw] sm:w-[270px] md:w-auto snap-start rounded-[20px] ${tints[i % tints.length]} border border-[var(--mib-line)] p-4 flex flex-col justify-between gap-3 hover:-translate-y-0.5 hover:shadow-[0_18px_35px_-25px_rgba(31,36,33,0.35)] transition-all`}
                >
                  <CardVectorPattern color={flourishColors[i % flourishColors.length]} />
                  <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-card)]">
                    <SafeImage
                      src={card.img}
                      fallbackSrc={card.fallbackImg}
                      alt={card.blankTitle ? '' : card.title}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                    />
                  </div>
                  <div className="relative z-10 flex items-center justify-between px-1">
                    <span className="m-serif text-[17px] font-medium text-[var(--mib-ink)]">
                      {card.blankTitle ? '' : card.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--mib-red)] group-hover:translate-x-1 transition-transform ml-auto" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. HAVE YOU SEEN */}
      <section
        className="relative z-10 py-10 sm:py-20"
        aria-labelledby="have-you-seen-title"
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="mb-6 sm:mb-10">
            <SectionVectorSeam variant="purple" />
          </div>
          <div className="mb-6 sm:mb-8">
            <h1 id="have-you-seen-title" className="m-d2 text-[var(--mib-ink)]">
              Have You Seen
            </h1>
          </div>
          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {HAVE_YOU_SEEN_CARDS.map((card, i) => {
              const tints = [
                'bg-[#f6e8f9]/70',
                'bg-[#e3f7f4]/70',
                'bg-[#fef2e4]/75',
                'bg-[#fdecf0]/70',
              ];
              const flourishColors = ['#8906a1', '#1c9a86', '#f99128', '#cd0f41'];
              return (
                <motion.a
                  key={card.href}
                  href={card.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4 }}
                  className={`relative overflow-hidden group shrink-0 w-[70vw] sm:w-[270px] md:w-auto snap-start rounded-[20px] border border-[var(--mib-line)] ${tints[i % tints.length]} p-4 flex flex-col justify-between gap-3 hover:border-[var(--mib-red)]/50 hover:shadow-[0_18px_35px_-25px_rgba(31,36,33,0.3)] transition-all`}
                >
                  <CardVectorPattern color={flourishColors[i % flourishColors.length]} />
                  <div className="relative z-10 aspect-[4/3] overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-card)]">
                    <SafeImage
                      src={card.img}
                      alt={card.title}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      fallbackLabel={card.title}
                    />
                  </div>
                  <div className="relative z-10 flex items-center justify-between px-1">
                    <span className="text-[14px] font-medium text-[var(--mib-ink)] truncate pr-2">
                      {card.title}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[var(--mib-muted)] group-hover:text-[var(--mib-red)] group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BAHRAIN JOBS & MUMS IN BAHRAIN FORUMS */}
      <section
        className="relative z-10 mib-animated-pattern py-10 sm:py-20"
        aria-labelledby="bahrain-jobs-title"
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="mb-6 sm:mb-10">
            <SectionVectorSeam variant="red" />
          </div>
          <h1 id="bahrain-jobs-title" className="m-d2 text-[var(--mib-ink)] mb-6 sm:mb-10">
            Bahrain Jobs
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-8 relative">
              <div className="flex justify-end pr-6 -mb-2 relative z-10 pointer-events-none">
                <PeekIllustration />
              </div>

              <div className="relative overflow-hidden rounded-[22px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-5 sm:p-8 shadow-[0_18px_40px_-28px_rgba(31,36,33,0.22)] lg:h-[calc(100%-64px)] flex flex-col justify-between gap-6">
                <CardVectorPattern color="#a3cd39" />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-4 pb-4 mb-5 border-b border-[var(--mib-line)]">
                    <h2 className="m-serif text-2xl font-medium text-[var(--mib-ink)]">
                      Lastest Jobs In Bahrain
                    </h2>
                    <a
                      href="https://www.mumsinbahrain.net/bahrain-jobs"
                      target="_blank"
                      rel="noreferrer"
                      className="s-tlink text-sm whitespace-nowrap shrink-0"
                    >
                      <span>View All</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>

                  <article className="rounded-xl border border-[var(--mib-line)] bg-[var(--mib-paper)] p-5 space-y-4">
                    <p className="text-[15px] leading-relaxed text-[var(--mib-ink-2)]">
                      Experienced female housemaid looking for a full-time or a part-time job. Can
                      take care of both pets and children. Please call me at 33571065
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--mib-line)]">
                      <a
                        href="tel:33571065"
                        className="inline-flex items-center gap-2 m-mono text-sm font-medium text-[var(--mib-ink)] hover:text-[var(--mib-red)]"
                      >
                        <Phone className="w-4 h-4 text-[var(--mib-green-deep)]" />
                        <span>33571065</span>
                      </a>
                      <a
                        href="https://www.mumsinbahrain.net/bahrain-jobs"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--mib-red)] hover:underline"
                      >
                        <Mail className="w-4 h-4" />
                        <span>View All</span>
                      </a>
                    </div>
                  </article>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 lg:mt-[64px]">
              <div
                className="relative overflow-hidden h-full rounded-[22px] p-7 sm:p-8 text-white flex flex-col justify-between gap-6 shadow-[0_24px_50px_-24px_rgba(205,15,65,0.5)]"
                style={{
                  background:
                    'radial-gradient(90% 90% at 100% 0%, rgba(249,145,40,0.28), transparent 60%), radial-gradient(80% 80% at 0% 100%, rgba(163,205,57,0.18), transparent 65%), #8f0b2f',
                }}
              >
                {/* Animated vector rings inside deep contrast card */}
                <svg
                  viewBox="0 0 240 240"
                  className="pointer-events-none absolute -top-12 -right-12 w-52 h-52 opacity-20"
                  aria-hidden="true"
                >
                  <motion.circle
                    cx="120"
                    cy="120"
                    r="86"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="1.4"
                    strokeDasharray="6 8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: '120px 120px' }}
                  />
                </svg>

                <div className="relative z-10 space-y-3">
                  <h2 className="m-serif text-2xl font-medium text-white leading-tight">
                    Mums in Bahrain Forums
                  </h2>
                  <h3 className="text-sm font-semibold text-[#ffe8b3]">
                    Discover the world of Mums in Bahrain.
                  </h3>
                  <h3 className="m-mono text-xs tracking-[0.08em] text-[#d5f78a]">
                    JOIN OUR COMMUNITY.
                  </h3>
                  <p className="text-[14px] leading-relaxed text-white/90 pt-1">
                    Mums in Bahrain aims to provide a &quot;Warm Bahraini Welcome&quot; to mums of
                    all nationalities who have children of any age.
                  </p>
                  <p className="text-[14px] leading-relaxed text-white/90">
                    Our events serve as connection points for mums and provide a wonderful selection
                    of things to do for them and for their kids.
                  </p>
                </div>

                <div className="relative z-10">
                  <a
                    href="http://forums.mumsinbahrain.net/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full h-11 rounded-xl bg-white text-[var(--mib-red-dark)] font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#faf9f5] transition-colors shadow-sm"
                  >
                    <span>Register</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. RECIPIES, MIB CHANNEL, TOOLS & CENTREPOINT */}
      <section className="relative z-10 py-10 sm:py-20" aria-label="Media and Tools">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail space-y-8 sm:space-y-10">
          <SectionVectorSeam variant="green" />

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 lg:gap-6 -mx-4 px-4 pb-2 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-3">
            {/* Recipies */}
            <div className="relative overflow-hidden shrink-0 w-[78vw] sm:w-[320px] lg:w-auto snap-start rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between">
                <h1 className="m-serif text-2xl font-medium text-[var(--mib-ink)]">Recipies</h1>
                <RecipesVectorBadge />
              </div>
              <div className="space-y-3">
                {RECIPES_ITEMS.map((rec) => (
                  <a
                    key={rec.href}
                    href={`https://www.mumsinbahrain.net${rec.href}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3.5 rounded-xl border border-[var(--mib-line)] bg-[var(--mib-paper)] p-2.5 hover:border-[var(--mib-red)]/50 transition-colors"
                  >
                    <div className="w-16 h-12 rounded-lg overflow-hidden bg-[var(--mib-sunk)] shrink-0">
                      <SafeImage
                        src={rec.img}
                        alt={rec.title}
                        fallbackLabel={rec.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    </div>
                    <h2 className="text-sm font-semibold text-[var(--mib-ink)] group-hover:text-[var(--mib-red)] transition-colors">
                      {rec.title}
                    </h2>
                  </a>
                ))}
              </div>
            </div>

            {/* MIB Channel */}
            <div className="relative overflow-hidden shrink-0 w-[78vw] sm:w-[320px] lg:w-auto snap-start rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <CardVectorPattern color="#cd0f41" />
              <h1 className="relative z-10 m-serif text-2xl font-medium text-[var(--mib-ink)]">
                MIB Channel
              </h1>
              <div className="relative z-10 aspect-video w-full overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[#111]">
                <iframe
                  title="MIB Channel"
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/0xyNGaMdE-8"
                  allowFullScreen
                />
              </div>
            </div>

            {/* Tools */}
            <div className="relative overflow-hidden shrink-0 w-[78vw] sm:w-[320px] lg:w-auto snap-start rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <h1 className="m-serif text-2xl font-medium text-[var(--mib-ink)]">Tools</h1>
              <div className="space-y-3">
                <ToolsVectorArt />
                <div className="rounded-xl overflow-hidden border border-[var(--mib-line)] bg-[var(--mib-sunk)]">
                  <SafeImage
                    src="/assets/mib/mib-channel.jpg"
                    alt="Tools"
                    className="w-full h-32 object-cover"
                    fallbackLabel="Tools"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Centrepoint 3-Column Row (exact grid-33 structure with Think Pink centered at natural 367x280) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center pt-2">
            <div className="hidden md:block min-h-[1px]" aria-hidden="true" />
            <div className="flex justify-center">
              <a
                href="https://www.mumsinbahrain.net/mysa2/api/index.php?out&a&36"
                rel="nofollow noreferrer"
                target="_blank"
                className="w-full max-w-[367px] aspect-[367/280] rounded-2xl overflow-hidden border border-[var(--mib-line)] bg-[var(--mib-card)] p-2 hover:border-[var(--mib-red)] transition-colors shadow-sm"
              >
                <SafeImage
                  src="/assets/mib/thinkpink.jpg"
                  alt="Think Pink Bahrain"
                  className="w-full h-full rounded-xl object-contain"
                />
              </a>
            </div>
            <div className="hidden md:block min-h-[1px]" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* 5. EVENTS & FLYERS TABS */}
      <section className="relative z-10 mib-animated-pattern py-10 sm:py-20" aria-label="Events">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="mb-6 sm:mb-10">
            <SectionVectorSeam variant="orange" />
          </div>
          <div
            role="tablist"
            className="flex items-center gap-5 sm:gap-8 border-b border-[var(--mib-line)] overflow-x-auto no-scrollbar mb-6 sm:mb-8"
          >
            {EVENT_TABS.map((tab) => {
              const isSelected = tab.id === activeEventTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveEventTab(tab.id)}
                  className={`relative pb-3.5 pt-2 text-[15px] sm:text-[17px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'text-[var(--mib-red)]'
                      : 'text-[var(--mib-muted)] hover:text-[var(--mib-ink)]'
                  }`}
                >
                  {tab.label}
                  {isSelected && (
                    <motion.span
                      layoutId="events-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--mib-red)] rounded-full"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {currentTab.flyers.length > 0 ? (
                <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-4 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-4 lg:grid-cols-5">
                  {currentTab.flyers.map((flyer, idx) => (
                    <button
                      key={`${flyer.img}-${idx}`}
                      type="button"
                      onClick={() =>
                        onOpenModal({
                          type: 'flyer',
                          title: flyer.alt || currentTab.label,
                          subtitle: currentTab.label,
                          img: flyer.img,
                        })
                      }
                      className="group shrink-0 w-[48vw] sm:w-[200px] md:w-auto snap-start rounded-2xl border border-[var(--mib-line)] bg-[var(--mib-card)] p-2 overflow-hidden hover:border-[var(--mib-red)]/50 hover:shadow-lg transition-all"
                    >
                      <div className="aspect-[190/260] w-full overflow-hidden rounded-xl bg-[var(--mib-sunk)]">
                        <SafeImage
                          src={flyer.img}
                          alt={flyer.alt || currentTab.label}
                          className="h-full w-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-[var(--mib-line)] bg-[var(--mib-card)] p-8 text-center m-mono text-sm text-[var(--mib-muted)]">
                  {currentTab.note}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 6. MOTHER STORIES */}
      <section
        className="relative z-10 py-10 sm:py-20"
        aria-labelledby="mother-stories-title"
      >
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="mb-6 sm:mb-10">
            <SectionVectorSeam variant="purple" />
          </div>
          <h1 id="mother-stories-title" className="m-d2 text-[var(--mib-ink)] mb-6 sm:mb-8">
            Mother Stories
          </h1>

          <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 md:gap-5 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4">
            {MOTHER_STORIES.map((story, idx) => {
              const storyTints = [
                'bg-[#fdecf0]/65',
                'bg-[#f0f7dc]/75',
                'bg-[#fef2e4]/75',
                'bg-[#e3f7f4]/75',
              ];
              const storyColors = ['#cd0f41', '#5a7b0b', '#f99128', '#1c9a86'];
              return (
                <motion.a
                  key={story.href}
                  href={`https://www.mumsinbahrain.net${story.href}`}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -4 }}
                  className={`relative overflow-hidden group shrink-0 w-[70vw] sm:w-[270px] md:w-auto snap-start rounded-[20px] border border-[var(--mib-line)] ${storyTints[idx % storyTints.length]} p-4 flex flex-col gap-3 hover:border-[var(--mib-red)]/50 hover:shadow-[0_18px_35px_-25px_rgba(31,36,33,0.3)] transition-all`}
                >
                  <CardVectorPattern color={storyColors[idx % storyColors.length]} />
                  <figure className="relative z-10 aspect-[269/187] overflow-hidden rounded-xl border border-[var(--mib-line)] bg-[var(--mib-card)]">
                    <SafeImage
                      src={story.img}
                      alt={story.alt}
                      className="h-full w-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      fallbackLabel={story.name}
                    />
                  </figure>
                  <div className="relative z-10 px-1">
                    <h2 className="m-serif text-xl font-medium text-[var(--mib-ink)] group-hover:text-[var(--mib-red)] transition-colors">
                      {story.name}
                    </h2>
                    <h3 className="text-sm text-[var(--mib-muted)] mt-0.5">{story.country}</h3>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. DIRECTORY PREVIEW */}
      <section className="relative z-10 py-12 sm:py-16" aria-label="Directory">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8 s-frame-rail">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setShowMoreDirectory((v) => !v)}
              className="h-11 px-6 rounded-full border border-[var(--mib-line-2)] bg-[var(--mib-card)] text-sm font-medium text-[var(--mib-ink)] inline-flex items-center gap-2 hover:border-[var(--mib-red)] hover:text-[var(--mib-red)] transition-colors shadow-sm"
            >
              {showMoreDirectory ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              <span>Load More Content</span>
            </button>
          </div>

          <AnimatePresence>
            {showMoreDirectory && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--mib-line)] pb-3">
                      <h2 className="m-serif text-xl font-medium text-[var(--mib-red)]">
                        GETTING AROUND
                      </h2>
                      <a
                        href="https://www.mumsinbahrain.net/discover-bahrain"
                        target="_blank"
                        rel="noreferrer"
                        className="s-tlink text-sm"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="space-y-3">
                      {DIRECTORY_GETTING_AROUND.map((row) => (
                        <p
                          key={row.name}
                          className="flex items-center justify-between gap-4 text-sm text-[var(--mib-ink)] border-b border-[var(--mib-line)]/60 pb-2.5 last:border-0 last:pb-0"
                        >
                          <span className="font-medium">{row.name}</span>
                          <span className="m-mono text-xs text-[var(--mib-muted)] text-right">
                            {row.detail}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-6 space-y-4">
                    <div className="flex items-center justify-between border-b border-[var(--mib-line)] pb-3">
                      <h2 className="m-serif text-xl font-medium text-[var(--mib-orange)]">
                        Activities
                      </h2>
                      <a
                        href="https://www.mumsinbahrain.net/kids-clubs-entertainment"
                        target="_blank"
                        rel="noreferrer"
                        className="s-tlink text-sm"
                      >
                        <span>View All</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                    <div className="space-y-3">
                      {DIRECTORY_ACTIVITIES.map((row) => (
                        <p
                          key={row.name}
                          className="flex items-center justify-between gap-4 text-sm text-[var(--mib-ink)] border-b border-[var(--mib-line)]/60 pb-2.5 last:border-0 last:pb-0"
                        >
                          <span className="font-medium">{row.name}</span>
                          <span className="m-mono text-xs text-[var(--mib-muted)] text-right">
                            {row.detail}
                          </span>
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
    </>
  );
};
