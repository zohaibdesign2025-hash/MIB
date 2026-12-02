import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Menu, X, Search, Plus, Minus } from 'lucide-react';
import { PRIMARY_NAV, UTILITY_LINKS, SOCIAL_LINKS, NavItem } from '../data/mibContent';
import { NavCartoonIcon, SocialCartoonIcon } from './Illustrations';
import type { ModalPayload } from './PreviewModal';

interface NavbarProps {
  onOpenModal: (payload: ModalPayload) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({});
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const aboutBahrainItem = PRIMARY_NAV.find((item) => item.label === 'ABOUT BAHRAIN');
  const mainBarNavItems = PRIMARY_NAV.filter((item) => item.label !== 'ABOUT BAHRAIN');

  const activeItem: NavItem | undefined = PRIMARY_NAV.find(
    (item) => item.label === openMenu && item.groups
  );

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 transition-shadow duration-200 ${
        scrolled ? 'shadow-[0_12px_30px_-14px_rgba(31,36,33,0.34)]' : ''
      }`}
    >
      {/* Tier 1: Signature Leaf Green Top Strip (#a3cd39) with ABOUT BAHRAIN + Colorful 3D Social Icons */}
      <div className="bg-[#a3cd39] border-b border-[#88b122]">
        <div className="max-w-[1260px] mx-auto px-3 sm:px-8 h-10 flex items-center justify-between gap-2 sm:gap-4 text-[11.5px] sm:text-[12.5px]">
          <div className="flex items-center gap-2.5 sm:gap-5 min-w-0">
            {UTILITY_LINKS.map((u) => (
              <a
                key={u.label}
                href={
                  u.href.startsWith('#')
                    ? u.href
                    : `https://www.mumsinbahrain.net${u.href.startsWith('/') ? u.href : ''}`
                }
                target={u.href.startsWith('#') ? undefined : '_blank'}
                rel={u.href.startsWith('#') ? undefined : 'noreferrer'}
                className="font-semibold text-[#1f2421] hover:text-[#7a0624] transition-colors whitespace-nowrap shrink-0"
              >
                {u.label}
              </a>
            ))}

            {aboutBahrainItem && (
              <>
                <span className="hidden lg:inline-block h-3.5 w-[1px] bg-[#1f2421]/20" aria-hidden="true" />
                <button
                  type="button"
                  onClick={() =>
                    setOpenMenu(openMenu === aboutBahrainItem.label ? null : aboutBahrainItem.label)
                  }
                  aria-expanded={openMenu === aboutBahrainItem.label}
                  className={`hidden lg:inline-flex items-center gap-1.5 font-bold whitespace-nowrap shrink-0 px-2 py-1 rounded-lg transition-colors ${
                    openMenu === aboutBahrainItem.label
                      ? 'bg-[#1f2421]/12 text-[#1f2421]'
                      : 'text-[#1f2421] hover:bg-[#1f2421]/8'
                  }`}
                >
                  <NavCartoonIcon label={aboutBahrainItem.label} />
                  <span>{aboutBahrainItem.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      openMenu === aboutBahrainItem.label ? 'rotate-180' : 'opacity-80'
                    }`}
                  />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {/* Colorful Social Media Icons */}
            <div className="hidden md:flex items-center gap-2 pr-3 border-r border-[#1f2421]/20">
              {SOCIAL_LINKS.map((s) => (
                <motion.a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  title={s.label}
                  aria-label={s.label}
                  whileHover={{ y: -1.5, scale: 1.1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                  className="inline-flex items-center justify-center focus-visible:outline-2 focus-visible:outline-[#1f2421] rounded-md"
                >
                  <SocialCartoonIcon socialKey={s.key} />
                  <span className="sr-only">{s.label}</span>
                </motion.a>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'auth',
                  mode: 'login',
                  title: 'Login',
                  subtitle: 'Mums in Bahrain',
                  href: '/mib-classified-login',
                })
              }
              className="font-semibold text-[#1f2421] hover:text-[#7a0624] transition-colors whitespace-nowrap"
            >
              Login
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'auth',
                  mode: 'register',
                  title: 'Register',
                  subtitle: 'JOIN OUR COMMUNITY.',
                  href: '/user/register',
                })
              }
              className="px-3 py-1 rounded-lg bg-[#cd0f41] text-white font-semibold hover:bg-[#a60a33] shadow-xs transition-colors whitespace-nowrap"
            >
              Register
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenModal({
                  type: 'search',
                  title: 'MUMS IN BAHRAIN',
                  subtitle: 'Search',
                })
              }
              aria-label="Search"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#7ea51e] bg-white/95 px-2.5 py-1 text-[12px] font-semibold text-[#1f2421] hover:bg-white transition-colors whitespace-nowrap"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Signature Crimson Red Main Navigation Bar (#cd0f41) */}
      <div className="relative overflow-visible bg-gradient-to-b from-[#d81447] to-[#cd0f41] border-b border-[#a60a33]">
        <div className="relative z-10 max-w-[1260px] mx-auto px-4 sm:px-8 h-[72px] flex items-center justify-between gap-4">
          <motion.a
            href="#top"
            title="MIB"
            whileHover={{ scale: 1.03 }}
            transition={{ type: 'spring', stiffness: 360, damping: 20 }}
            className="shrink-0 flex items-center py-1 focus-visible:outline-2 focus-visible:outline-white rounded"
          >
            <img
              src="/assets/mib/logo.png"
              alt="Mums in Bahrain"
              className="h-[46px] sm:h-[52px] w-auto object-contain [filter:drop-shadow(1.8px_0_0_rgba(255,255,255,0.96))_drop-shadow(-1.8px_0_0_rgba(255,255,255,0.96))_drop-shadow(0_1.8px_0_rgba(255,255,255,0.96))_drop-shadow(0_-1.8px_0_rgba(255,255,255,0.96))_drop-shadow(0_4px_10px_rgba(31,36,33,0.28))]"
            />
          </motion.a>

          {/* Remaining 7 Categories on Signature Crimson Bar (Modern Solid White Icons) */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Main navigation"
          >
            {mainBarNavItems.map((item) => {
              const hasDropdown = Boolean(item.groups?.length);
              const isOpen = openMenu === item.label;

              if (!hasDropdown) {
                return (
                  <a
                    key={item.label}
                    href={item.href === '/classified' ? '#classifieds' : '#top-showcase'}
                    className="group relative px-2.5 xl:px-3 py-2 rounded-xl text-[13px] xl:text-[13.5px] font-semibold text-white hover:bg-white/15 inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
                  >
                    <NavCartoonIcon label={item.label} />
                    <span>{item.label}</span>
                  </a>
                );
              }

              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : item.label)}
                  aria-expanded={isOpen}
                  className={`group relative px-2.5 xl:px-3 py-2 rounded-xl text-[13px] xl:text-[13.5px] font-semibold text-white inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                    isOpen ? 'bg-white/22 shadow-inner' : 'hover:bg-white/15'
                  }`}
                >
                  <NavCartoonIcon label={item.label} />
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      isOpen ? 'rotate-180' : 'opacity-85'
                    }`}
                  />
                  {isOpen && (
                    <motion.span
                      layoutId="nav-active-line"
                      className="absolute bottom-0.5 left-2.5 right-2.5 h-[2.5px] bg-white rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            className="lg:hidden h-10 w-10 rounded-xl bg-white text-[#cd0f41] shadow-sm flex items-center justify-center"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Editorial Mega Dropdown Panel */}
          <AnimatePresence>
            {activeItem && activeItem.groups && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.16, ease: [0.2, 0.7, 0.2, 1] }}
                className="hidden lg:block absolute left-4 right-4 sm:left-8 sm:right-8 top-[calc(100%+6px)] overflow-hidden rounded-[20px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-7 shadow-[0_24px_52px_-16px_rgba(31,36,33,0.2)]"
              >
                <div className="grid grid-cols-5 gap-6">
                  {activeItem.groups.map((grp, gIdx) => {
                    const hdrColors = [
                      'text-[#cd0f41]',
                      'text-[#5a7b0b]',
                      'text-[#1c9a86]',
                      'text-[#b85a00]',
                    ];
                    return (
                      <div key={grp.heading} className="space-y-3">
                        <div
                          className={`m-mono text-[11px] uppercase tracking-[0.1em] font-semibold ${hdrColors[gIdx % hdrColors.length]}`}
                        >
                          {grp.heading}
                        </div>
                        <ul className="space-y-1.5">
                          {grp.links.map((link) => (
                            <li key={link.label}>
                              <a
                                href={`https://www.mumsinbahrain.net${link.href.startsWith('/') ? link.href : `/${link.href}`}`}
                                target="_blank"
                                rel="noreferrer"
                                className="text-[13px] text-[var(--mib-ink-2)] hover:text-[var(--mib-red)] transition-colors block py-0.5"
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}

                  <div className="border-l border-[var(--mib-line)] pl-6 flex flex-col justify-between gap-4">
                    <div className="rounded-xl overflow-hidden border border-[var(--mib-line)] bg-[var(--mib-sunk)]">
                      <img
                        src="/assets/mib/menu-ad.jpg"
                        alt={activeItem.label}
                        className="w-full h-36 object-cover"
                      />
                    </div>
                    <div className="space-y-1.5 pt-2 border-t border-[var(--mib-line)]">
                      {UTILITY_LINKS.map((u) => (
                        <a
                          key={u.label}
                          href={
                            u.href.startsWith('#')
                              ? u.href
                              : `https://www.mumsinbahrain.net${u.href.startsWith('/') ? u.href : ''}`
                          }
                          className="block text-xs font-medium text-[var(--mib-ink-2)] hover:text-[var(--mib-red)]"
                          onClick={() => setOpenMenu(null)}
                        >
                          {u.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Sheet with + / - Accordions */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                className="lg:hidden absolute left-3 right-3 sm:left-4 sm:right-4 top-[calc(100%+6px)] max-h-[75vh] overflow-y-auto rounded-[18px] border border-[var(--mib-line)] bg-[var(--mib-card)] p-4 sm:p-5 shadow-xl space-y-2.5"
              >
                <div className="flex md:hidden items-center justify-between pb-3 border-b border-[var(--mib-line)]">
                  <div className="flex items-center gap-3">
                    {SOCIAL_LINKS.map((s) => (
                      <a
                        key={s.key}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        title={s.label}
                        aria-label={s.label}
                        className="inline-flex items-center justify-center rounded-lg hover:scale-105 transition-transform"
                      >
                        <SocialCartoonIcon socialKey={s.key} />
                        <span className="sr-only">{s.label}</span>
                      </a>
                    ))}
                  </div>
                </div>

                {PRIMARY_NAV.map((item) => {
                  const hasGroups = Boolean(item.groups?.length);
                  const isExpanded = !!mobileExpanded[item.label];

                  if (!hasGroups) {
                    return (
                      <div
                        key={item.label}
                        className="border-b border-[var(--mib-line)]/70 pb-2 last:border-b-0 last:pb-0"
                      >
                        <a
                          href={item.href === '/classified' ? '#classifieds' : '#top-showcase'}
                          onClick={() => setMobileOpen(false)}
                          className="w-full min-h-[44px] flex items-center justify-between gap-2 text-sm font-semibold text-[var(--mib-red)] hover:text-[var(--mib-red-dark)] transition-colors"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <NavCartoonIcon label={item.label} />
                            <span>{item.label}</span>
                          </span>
                        </a>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={item.label}
                      className="border-b border-[var(--mib-line)]/70 pb-2 last:border-b-0 last:pb-0"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setMobileExpanded((prev) => ({
                            ...prev,
                            [item.label]: !prev[item.label],
                          }))
                        }
                        aria-expanded={isExpanded}
                        className="w-full min-h-[44px] flex items-center justify-between gap-3 text-left text-sm font-semibold text-[var(--mib-red)] hover:text-[var(--mib-red-dark)] transition-colors cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <NavCartoonIcon label={item.label} />
                          <span>{item.label}</span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-7 w-7 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-paper)] text-[var(--mib-ink)] inline-flex items-center justify-center shrink-0"
                        >
                          {isExpanded ? (
                            <Minus className="w-3.5 h-3.5" />
                          ) : (
                            <Plus className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isExpanded && item.groups && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 pb-2.5 pl-2">
                              {item.groups.map((g) => (
                                <div key={g.heading}>
                                  <div className="m-mono text-[11px] text-[var(--mib-green-deep)] mb-1">
                                    {g.heading}
                                  </div>
                                  <ul className="space-y-1">
                                    {g.links.map((l) => (
                                      <li key={l.label}>
                                        <a
                                          href={`https://www.mumsinbahrain.net${l.href.startsWith('/') ? l.href : `/${l.href}`}`}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="block py-1 text-xs text-[var(--mib-ink-2)] hover:text-[var(--mib-red)]"
                                        >
                                          {l.label}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
