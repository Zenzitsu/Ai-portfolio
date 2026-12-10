import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';

export default function Experience() {
  const containerRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 60%'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <Pill>EXPERIENCE TIMELINE</Pill>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl lg:text-6xl">
            INTERNSHIPS & ROLES
          </h2>
        </Reveal>

        <div ref={containerRef} className="relative mt-14 pl-7 sm:pl-10">
          {/* Background track */}
          <div className="absolute bottom-2 left-2.5 top-2 w-[2px] bg-[#E5E5E0] sm:left-3.5" />
          {/* Animated orange progress line */}
          <motion.div
            style={{ scaleY: prefersReducedMotion ? 1 : lineScale }}
            className="absolute bottom-2 left-2.5 top-2 w-[2px] origin-top bg-brand-orange sm:left-3.5"
          />

          <div className="space-y-8">
            {experience.map((item, idx) => (
              <Reveal key={`${item.company}-${idx}`} delay={idx * 0.08}>
                <div className="relative rounded-card border border-[#E5E5E0] bg-[#F5F5F3]/60 p-6 transition-colors hover:border-[#0B0B0B]/25 sm:p-8">
                  {/* Timeline node */}
                  <span className="absolute -left-[26px] top-8 flex h-5 w-5 items-center justify-center rounded-full border-2 border-brand-orange bg-white sm:-left-[34px]">
                    <span className="h-2 w-2 rounded-full bg-brand-orange" />
                  </span>

                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-brand-orange">
                        <Briefcase className="h-3.5 w-3.5" />
                        {item.company}
                      </span>
                      <h3 className="mt-1 font-display text-2xl font-extrabold text-[#0B0B0B]">
                        {item.role}
                      </h3>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-brand-muted">
                      <span className="rounded-pill border border-[#E5E5E0] bg-white px-3 py-1">
                        {item.start} — {item.end}
                      </span>
                      {item.location && (
                        <span className="rounded-pill border border-[#E5E5E0] bg-white px-3 py-1">
                          {item.location}
                        </span>
                      )}
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {item.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#2C2C2A]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-orange" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
