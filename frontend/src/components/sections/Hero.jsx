import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { profile, projects } from '../../data/portfolio';
import { scrollToSection } from '../../hooks/useLenis';

export default function Hero() {
  const sectionRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const featured = projects.find((p) => p.featured) || projects[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 60]);
  const watermarkY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : -40]);

  const letters = profile.firstName.split('');

  const portraitFadeMask = {
    WebkitMaskImage:
      'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.75) 78%, rgba(0,0,0,0) 97%)',
    maskImage:
      'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,1) 62%, rgba(0,0,0,0.75) 78%, rgba(0,0,0,0) 97%)',
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] overflow-hidden bg-gradient-to-br from-[#F25C24] via-[#F25C24] to-[#DF4613] pt-20 text-white lg:min-h-screen"
    >
      {/* Architectural Grid Overlay with + markers (from template) */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="relative h-full w-full">
          {/* Vertical grid lines */}
          <div className="absolute inset-y-0 left-0 w-px bg-white/15" />
          <div className="absolute inset-y-0 left-1/4 hidden w-px bg-white/10 md:block" />
          <div className="absolute inset-y-0 left-1/2 w-px bg-white/15" />
          <div className="absolute inset-y-0 left-3/4 hidden w-px bg-white/10 md:block" />
          <div className="absolute inset-y-0 right-0 w-px bg-white/15" />

          {/* Horizontal grid lines */}
          <div className="absolute inset-x-0 top-[14%] h-px bg-white/15" />
          <div className="absolute inset-x-0 top-[52%] h-px bg-white/15" />
          <div className="absolute inset-x-0 bottom-[10%] h-px bg-white/15" />

          {/* + Corner intersection markers */}
          {[
            'left-0 top-[14%]',
            'left-1/2 top-[14%]',
            'right-0 top-[14%]',
            'left-0 top-[52%]',
            'left-1/2 top-[52%]',
            'right-0 top-[52%]',
            'left-0 bottom-[10%]',
            'right-0 bottom-[10%]',
          ].map((pos, idx) => (
            <span
              key={idx}
              className={`absolute ${pos} -translate-x-1/2 -translate-y-1/2 font-mono text-xs text-white/60`}
            >
              +
            </span>
          ))}
        </div>
      </div>

      {/* Giant Watermark Behind Portrait */}
      <motion.div
        style={{ y: watermarkY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[11%] z-0 flex select-none justify-center overflow-hidden px-4"
      >
        <span className="font-display text-[15vw] font-black uppercase leading-none tracking-[-0.04em] text-black/[0.11] lg:text-[13.5vw]">
          {profile.firstName}
        </span>
      </motion.div>

      {/* Desktop Portrait: Anchored behind foreground display text and blended seamlessly */}
      <div className="pointer-events-none hidden lg:block">
        <motion.div
          style={{ y: photoY }}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-0 left-[48%] z-10 w-[450px] -translate-x-1/2 xl:w-[520px]"
        >
          {/* Warm atmospheric backlight */}
          <div
            aria-hidden="true"
            className="absolute inset-x-10 bottom-16 top-10 rounded-full bg-[#FF8D4D]/40 blur-[65px]"
          />

          <div className="relative" style={portraitFadeMask}>
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              className="relative h-auto w-full select-none object-contain contrast-[1.04] saturate-[1.06] sepia-[0.12] drop-shadow-[0_24px_50px_rgba(120,25,0,0.35)]"
            />
            {/* Warm orange rim wash for studio cohesion */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#E54B17]/80 via-[#F25C24]/15 to-transparent mix-blend-color"
            />
          </div>
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto flex min-h-[calc(92vh-5rem)] max-w-[1360px] flex-col justify-between px-5 pb-10 pt-8 sm:px-8 lg:min-h-[calc(100vh-5rem)] lg:px-12 lg:pb-12">
        {/* Top/Middle row: Left Tagline + Mobile Portrait + Right Cards */}
        <div className="relative grid flex-1 grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Left Tagline */}
          <div className="order-2 self-center lg:order-1 lg:col-span-5 lg:pb-10">
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="max-w-xs font-mono text-xs font-medium uppercase leading-relaxed tracking-[0.06em] text-white/95 sm:text-[13px]"
            >
              {profile.tagline}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-5 flex flex-wrap items-center gap-3"
            >
              <button
                type="button"
                onClick={() => scrollToSection('#work')}
                className="inline-flex items-center gap-2 rounded-pill bg-white px-4 py-2.5 text-xs font-semibold text-[#0B0B0B] shadow-soft transition hover:bg-[#0B0B0B] hover:text-white"
              >
                Explore Work
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-pill border border-white/40 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                Resume PDF
              </a>
            </motion.div>
          </div>

          {/* Mobile / Tablet Portrait (blended with same fade mask) */}
          <div className="order-1 flex justify-center lg:hidden">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-[280px] sm:w-[340px]"
            >
              <div
                aria-hidden="true"
                className="absolute inset-6 rounded-full bg-[#FF8D4D]/40 blur-3xl"
              />
              <div className="relative" style={portraitFadeMask}>
                <img
                  src={profile.photo}
                  alt={`${profile.name} portrait`}
                  className="relative h-auto w-full select-none object-contain contrast-[1.04] saturate-[1.06] sepia-[0.12]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#E54B17]/80 via-[#F25C24]/15 to-transparent mix-blend-color"
                />
              </div>
            </motion.div>
          </div>

          {/* Spacer on desktop for portrait area */}
          <div className="hidden lg:order-2 lg:col-span-4 lg:block" />

          {/* Right Column: Floating Featured Project Card + Dark "Ask My AI" Card */}
          <div className="order-3 flex flex-col items-start justify-between gap-5 self-stretch lg:col-span-3 lg:items-end lg:py-8">
            {featured && (
              <motion.button
                type="button"
                data-cursor="VIEW"
                onClick={() => scrollToSection('#work')}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                animate={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 1, y: [0, -7, 0] }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0.4 }
                    : {
                        opacity: { duration: 0.5, delay: 0.3 },
                        y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
                      }
                }
                className="group w-full max-w-[235px] overflow-hidden rounded-2xl bg-white p-2 text-left text-[#0B0B0B] shadow-card transition-transform hover:-translate-y-1"
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl bg-[#151515]">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-0.5 text-[11px]">
                  <span className="truncate font-semibold tracking-tight">
                    {featured.title.split('—')[0].trim()}
                  </span>
                  <span className="shrink-0 font-mono text-brand-muted">
                    /{featured.category.split('/')[0].trim()}
                  </span>
                </div>
              </motion.button>
            )}

            <motion.button
              type="button"
              data-cursor="ASK AI"
              onClick={() => scrollToSection('#ask-ai')}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="group flex w-full max-w-[280px] items-center justify-between gap-3 rounded-2xl bg-[#0B0B0B] p-3 text-left text-white shadow-card transition-transform hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-brand-orange/90">
                  <img
                    src={profile.photo}
                    alt=""
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-brand-orange">
                    <Sparkles className="h-2.5 w-2.5" />
                    Ask My AI
                  </span>
                  <p className="font-display text-sm font-bold leading-tight">{profile.name}</p>
                  <p className="text-[11px] text-white/60">Chat or Speak Live</p>
                </div>
              </div>

              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0B0B0B] transition-transform group-hover:rotate-45">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </motion.button>
          </div>
        </div>

        {/* Bottom-left Giant Bold Display Name overlapping bottom fade */}
        <div className="relative z-20 mt-2 lg:mt-0">
          <p className="font-mono text-xs font-medium tracking-wider text-white/90 drop-shadow-sm">
            {profile.year} · {profile.role.toUpperCase()}
          </p>
          <h1 className="mt-1 flex flex-wrap font-display text-[14.5vw] font-black uppercase leading-[0.86] tracking-[-0.04em] text-white drop-shadow-[0_6px_24px_rgba(11,11,11,0.16)] sm:text-[12vw] lg:text-[8.75rem]">
            {letters.map((char, index) => (
              <motion.span
                key={`${char}-${index}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: 0.08 + index * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {char}
              </motion.span>
            ))}
          </h1>
        </div>
      </div>

      {/* Subtle bottom edge blend across hero base */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-t from-[#DF4613]/75 via-[#F25C24]/20 to-transparent"
      />
    </section>
  );
}
