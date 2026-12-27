import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Logo } from './Logo';
import { isPartnersPath } from '../Opener';
import { AnimatePresence, motion } from 'framer-motion';

// Client plan pages are private references, not sales pages. No Apply CTA.
const NO_CTA_PATHS = ['/thegeronimoplan', '/geronimo-theplan', '/geronimotheplan', '/margot', '/themargotplan', '/thecultivatedplan', '/cultivated-theplan', '/thechloeplan', '/advisoryoutline', '/founding-agreement', '/home-draft', '/partnerday/pay', '/'];

export function Navigation() {
  const location = useLocation();
  const path = location.pathname.toLowerCase();
  const hideCta = NO_CTA_PATHS.includes(path);
  // Founding pages are buy direct, never apply (Sean, 13 Nov).
  const founding = path.startsWith('/founding') || path === '/open';
  // Strategy Day page pays direct too (Sean, 10 Dec). Same top bar, its own label.
  const brandday = path === '/brandday' || path === '/brand-day' || path === '/strategyday';
  // A founder an associate introduced books a fit call, never the application (Sean, 27 Dec).
  const partnerday = path === '/partnerday';
  const [scrolled, setScrolled] = useState(false);
  const [showMobile, setShowMobile] = useState(false);
  const lastScrollY = useRef(0);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 20);

      if (currentY < 400) {
        setShowMobile(false);
      } else if (currentY < lastScrollY.current) {
        // Scrolling up
        setShowMobile(true);
      } else {
        // Scrolling down
        setShowMobile(false);
      }

      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* The Partner Hub carries its own lockup (Sean, 25 Dec). */
  if (isPartnersPath(path)) return null;

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled || (path === '/founding' || brandday || path === '/founding-draft' || path === '/founding-advisory' || path === '/founding-growth' || path === '/advisoryoutline' || path === '/founding-agreement' || path === '/home-draft' || path === '/') ? 'bg-base/80 backdrop-blur-xl border-b border-zinc-800/50' : ''
      }`}>
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" onClick={handleClick} className="flex items-center gap-2.5 text-white group">
              <Logo className={`${founding ? 'w-6 h-6' : 'w-5 h-5'} text-white group-hover:text-zinc-400 transition-colors`} />
              <span className={`font-semibold ${founding ? 'text-[18px]' : 'text-[15px]'}`}>The Authority Engine</span>
            </Link>

            {!hideCta && founding && (
              <a
                href="#price"
                className="btn-pulse hidden sm:flex items-center px-5 py-2 text-sm font-semibold bg-white text-black rounded-full hover:bg-zinc-200 transition-all"
              >
                {Date.now() < Date.parse('2026-12-01T00:00:00+10:00') ? 'Secure your January place' : 'Secure your February place'}
              </a>
            )}
            {!hideCta && (brandday || partnerday) && (
              <a
                href={partnerday ? '#fit-call' : '#price'}
                className="hidden sm:flex items-center px-5 py-2 text-sm font-semibold bg-white text-black rounded-full hover:bg-zinc-200 transition-all"
              >
                {partnerday ? 'Book your fit call' : 'Book your Strategy Day'}
              </a>
            )}
            {!hideCta && !founding && !brandday && !partnerday && (
              <a
                href="/apply"
                className="hidden sm:flex items-center px-5 py-2 text-sm font-medium text-white border border-zinc-800 rounded-full hover:border-zinc-600 hover:bg-elevated transition-all"
              >
                Apply now
              </a>
            )}
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {showMobile && !hideCta && !founding && !brandday && !partnerday && (
          <motion.div
            className="fixed bottom-6 left-0 right-0 sm:hidden z-50 px-5 pointer-events-none"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <a
              href="/apply"
              className="flex items-center justify-center w-full py-3 text-[14px] font-semibold bg-white text-black rounded-full pointer-events-auto hover:bg-zinc-200 transition-colors shadow-[0_4px_20px_rgba(0,0,0,0.4)]"
            >
              Apply now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
