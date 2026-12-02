import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink, Search, Check, Copy } from 'lucide-react';
import { SafeImage } from './SafeImage';

export interface ModalPayload {
  type: 'article' | 'flyer' | 'classified' | 'auth' | 'search' | 'share' | 'post-ad';
  title: string;
  subtitle?: string;
  body?: string;
  img?: string;
  href?: string;
  mode?: 'login' | 'register';
}

interface PreviewModalProps {
  modal: ModalPayload | null;
  onClose: () => void;
}

const resolveMibUrl = (href?: string) => {
  if (!href || href === '#') return 'https://www.mumsinbahrain.net/';
  if (href.startsWith('http')) return href;
  return `https://www.mumsinbahrain.net${href.startsWith('/') ? '' : '/'}${href}`;
};

export const PreviewModal: React.FC<PreviewModalProps> = ({ modal, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!modal) return null;

  const fullUrl = resolveMibUrl(modal.href);

  const handleCopy = () => {
    navigator.clipboard?.writeText(fullUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#1f2421]/60 backdrop-blur-[2px] p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 14, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
          className="relative w-full max-w-xl rounded-2xl border border-[var(--mib-line)] bg-[var(--mib-card)] shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between border-b border-[var(--mib-line)] px-6 py-4 bg-[var(--mib-paper)]">
            <div className="min-w-0 pr-4">
              {modal.subtitle && (
                <div className="m-mono text-[11px] text-[var(--mib-red)] mb-0.5">{modal.subtitle}</div>
              )}
              <h3 className="m-serif text-xl font-medium text-[var(--mib-ink)] truncate">{modal.title}</h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="h-9 w-9 rounded-lg border border-[var(--mib-line-2)] flex items-center justify-center text-[var(--mib-ink-2)] hover:text-[var(--mib-ink)] hover:border-[var(--mib-ink)] transition-colors shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-6 max-h-[75vh] overflow-y-auto space-y-4">
            {modal.img && (
              <div className="rounded-xl overflow-hidden border border-[var(--mib-line)] bg-[var(--mib-sunk)] max-h-[380px] flex items-center justify-center">
                <SafeImage
                  src={modal.img}
                  alt={modal.title}
                  className="w-full h-full max-h-[380px] object-contain"
                  fallbackLabel={modal.title}
                />
              </div>
            )}

            {modal.body && (
              <p className="text-[15px] leading-relaxed text-[var(--mib-ink-2)]">{modal.body}</p>
            )}

            {modal.type === 'search' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3"
              >
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setSubmitted(false);
                    }}
                    placeholder="Search"
                    className="flex-1 h-11 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-paper)] px-3.5 text-sm text-[var(--mib-ink)] focus:outline-none focus:border-[var(--mib-red)]"
                  />
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[var(--mib-red-dark)] transition-colors whitespace-nowrap"
                  >
                    <Search className="w-4 h-4" />
                    Search
                  </button>
                </div>
                {submitted && searchQuery.trim() && (
                  <div className="rounded-xl border border-[var(--mib-line)] bg-[var(--mib-paper)] p-3.5 text-sm text-[var(--mib-ink-2)] flex items-center justify-between gap-3">
                    <span>MUMS IN BAHRAIN: {searchQuery}</span>
                    <a
                      href={`https://www.mumsinbahrain.net/search/node/${encodeURIComponent(searchQuery)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="s-tlink text-sm whitespace-nowrap"
                    >
                      View All <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                )}
              </form>
            )}

            {modal.type === 'auth' && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
                className="space-y-3"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full h-11 rounded-lg border border-[var(--mib-line-2)] bg-[var(--mib-paper)] px-3.5 text-sm text-[var(--mib-ink)] focus:outline-none focus:border-[var(--mib-red)]"
                />
                {!submitted ? (
                  <button
                    type="submit"
                    className="w-full h-11 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium hover:bg-[var(--mib-red-dark)] transition-colors"
                  >
                    {modal.mode === 'register' ? 'Register' : 'Login'}
                  </button>
                ) : (
                  <div className="rounded-xl border border-[var(--mib-green)] bg-[var(--mib-green-soft)] px-4 py-3 text-sm text-[var(--mib-green-deep)] flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2">
                      <Check className="w-4 h-4" /> Mums in Bahrain
                    </span>
                    <a
                      href={fullUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline whitespace-nowrap"
                    >
                      {modal.mode === 'register' ? 'Register' : 'Login'}
                    </a>
                  </div>
                )}
              </form>
            )}

            {modal.type === 'share' && (
              <div className="flex items-center gap-2 rounded-xl border border-[var(--mib-line)] bg-[var(--mib-paper)] p-3">
                <input
                  type="text"
                  readOnly
                  value={fullUrl}
                  className="flex-1 bg-transparent text-xs m-mono text-[var(--mib-ink-2)] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="h-9 px-3.5 rounded-lg bg-[var(--mib-ink)] text-white text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Share'}
                </button>
              </div>
            )}

            {modal.href && modal.type !== 'search' && modal.type !== 'auth' && (
              <div className="pt-2 flex items-center justify-between border-t border-[var(--mib-line)]">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-4 rounded-lg border border-[var(--mib-line-2)] text-sm font-medium text-[var(--mib-ink-2)] hover:border-[var(--mib-ink)] transition-colors"
                >
                  Close
                </button>
                <a
                  href={fullUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="h-10 px-5 rounded-lg bg-[var(--mib-red)] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[var(--mib-red-dark)] transition-colors"
                >
                  {modal.type === 'classified' ? 'View All' : 'Readmore'}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
