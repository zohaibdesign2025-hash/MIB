import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';
import { FOOTER_COLUMNS, SOCIAL_LINKS } from '../data/mibContent';
import { FooterHorizonIllustration } from './Illustrations';

export const Footer: React.FC = () => {
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (heading: string) => {
    setOpenGroups((prev) => ({
      ...prev,
      [heading]: !prev[heading],
    }));
  };

  return (
    <footer className="relative">
      {/* Mestra-style Animated Illustrated Horizon Art */}
      <FooterHorizonIllustration />

      {/* Exact Mums in Bahrain #cd0f41 Footer Band */}
      <div className="bg-[#cd0f41] text-white pt-8 sm:pt-10 pb-10">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8 pb-8 sm:pb-10 border-b border-white/20"
          >
            {FOOTER_COLUMNS.map((col, colIdx) => (
              <div key={colIdx} className="space-y-3 md:space-y-6">
                {col.map((group) => {
                  const hasLinks = group.links.length > 0;
                  const isOpen = !!openGroups[group.heading];

                  return (
                    <div
                      key={group.heading}
                      className="border-b border-white/15 pb-2.5 md:border-b-0 md:pb-0"
                    >
                      {hasLinks ? (
                        <>
                          {/* Mobile-only + / - Accordion */}
                          <div className="md:hidden">
                            <button
                              type="button"
                              onClick={() => toggleGroup(group.heading)}
                              aria-expanded={isOpen}
                              className="w-full flex items-center justify-between gap-3 py-1.5 text-left text-sm font-semibold tracking-wide text-white min-h-[44px] hover:text-white/90 transition-colors cursor-pointer"
                            >
                              <span>{group.heading}</span>
                              <span
                                aria-hidden="true"
                                className="h-6 w-6 rounded-md border border-white/30 bg-white/15 inline-flex items-center justify-center shrink-0"
                              >
                                {isOpen ? (
                                  <Minus className="w-3.5 h-3.5" />
                                ) : (
                                  <Plus className="w-3.5 h-3.5" />
                                )}
                              </span>
                            </button>

                            <AnimatePresence initial={false}>
                              {isOpen && (
                                <motion.div
                                  key="content"
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: 'auto', opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
                                  className="overflow-hidden"
                                >
                                  <ul className="space-y-2 pt-1.5 pb-2">
                                    {group.links.map((link) => (
                                      <li key={link.label}>
                                        <a
                                          href={`https://www.mumsinbahrain.net${link.href}`}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="block py-0.5 text-[13px] text-white/85 hover:text-white hover:underline underline-offset-2 transition-colors"
                                        >
                                          {link.label}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>

                          {/* Desktop: Static always-open list (no accordion) */}
                          <div className="hidden md:block space-y-2.5">
                            <div className="text-sm font-semibold tracking-wide text-white">
                              {group.heading}
                            </div>
                            <ul className="space-y-1.5">
                              {group.links.map((link) => (
                                <li key={link.label}>
                                  <a
                                    href={`https://www.mumsinbahrain.net${link.href}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-[13px] text-white/85 hover:text-white hover:underline underline-offset-2 transition-colors"
                                  >
                                    {link.label}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </>
                      ) : (
                        <div className="py-1.5 min-h-[44px] md:min-h-0 md:py-0 flex items-center text-sm font-semibold tracking-wide text-white">
                          {group.heading}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </nav>

          {/* Social & Copyright Bottom Row */}
          <div className="pt-7 sm:pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 text-[13px] text-white/90">
            <div className="flex flex-wrap items-center gap-3">
              <img
                src="/assets/mib/logo.png"
                alt="Mums in Bahrain"
                className="h-9 w-auto object-contain mr-1 sm:mr-2 [filter:drop-shadow(1.5px_0_0_rgba(255,255,255,0.96))_drop-shadow(-1.5px_0_0_rgba(255,255,255,0.96))_drop-shadow(0_1.5px_0_rgba(255,255,255,0.96))_drop-shadow(0_-1.5px_0_rgba(255,255,255,0.96))]"
              />
              <span>&copy; 2015. Mums in Bahrain. All Rights Reserved.</span>
              <a href="#top" className="hover:underline">
                Privacy &amp; Disclaimer
              </a>
              <span aria-hidden="true">|</span>
              <a href="#top" className="hover:underline">
                Terms &amp; Conditions
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    title={s.label}
                    className="h-10 sm:h-8 px-3 rounded-lg border border-white/30 bg-white/10 text-xs font-medium text-white hover:bg-white hover:text-[#cd0f41] transition-colors inline-flex items-center"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
              <span className="text-xs text-white/80">Powered By:</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
