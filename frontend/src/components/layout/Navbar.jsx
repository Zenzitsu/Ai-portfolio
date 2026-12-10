import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { scrollToSection } from '../../hooks/useLenis';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Ask AI', href: '#ask-ai' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 60);
    if (latest > 160 && latest > previous && !mobileOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollToSection(href);
  };

  return (
    <>
      <motion.header
        animate={{ y: hidden ? -100 : 0 }}
        transition={{ duration: 0.28, ease: 'easeOut' }}
        className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-300 ${
          scrolled
            ? 'border-b border-black/10 bg-[#F5F5F3]/90 text-[#0B0B0B] backdrop-blur-md'
            : 'bg-transparent text-white'
        }`}
      >
        <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="font-display text-lg font-bold tracking-tight"
          >
            {profile.brand}
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {navLinks.map((item) => {
              const isActive = active === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className={`relative text-xs font-medium tracking-wide transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className={`absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${
                        scrolled ? 'bg-brand-orange' : 'bg-white'
                      }`}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#ask-ai"
              onClick={(e) => handleLinkClick(e, '#ask-ai')}
              className={`hidden items-center gap-1.5 rounded-pill px-4 py-2 text-xs font-semibold transition sm:inline-flex ${
                scrolled
                  ? 'bg-[#0B0B0B] text-white hover:bg-brand-orange'
                  : 'bg-white text-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5 text-brand-orange" />
              Ask My AI
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-pill md:hidden"
            >
              <span className="h-[2px] w-6 bg-current" />
              <span className="h-[2px] w-6 bg-current" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0B0B] p-6 text-white md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg font-bold">{profile.brand}</span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="rounded-pill border border-white/20 p-2"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="mt-12 flex flex-col gap-5" aria-label="Mobile">
              {navLinks.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  className="font-display text-3xl font-extrabold uppercase tracking-tight hover:text-brand-orange"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
