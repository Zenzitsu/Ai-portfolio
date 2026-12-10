import { motion, useReducedMotion } from 'framer-motion';
import { skills } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';

export default function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <Pill>TECHNICAL ARSENAL</Pill>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl">
            SKILLS & CAPABILITIES
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {Object.entries(skills).map(([category, items], catIdx) => (
            <Reveal key={category} delay={catIdx * 0.07}>
              <div className="h-full rounded-card border border-[#E5E5E0] bg-[#F5F5F3]/60 p-6 sm:p-7">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-[#0B0B0B]">
                    {category}
                  </h3>
                  <span className="font-mono text-xs text-brand-orange">
                    0{catIdx + 1}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap gap-2.5">
                  {items.map((skill, idx) => (
                    <motion.span
                      key={skill}
                      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: idx * 0.04 }}
                      className="rounded-pill border border-[#E5E5E0] bg-white px-4 py-2 text-xs font-semibold text-[#0B0B0B] shadow-sm transition-colors hover:border-brand-orange hover:bg-brand-orange hover:text-white"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
