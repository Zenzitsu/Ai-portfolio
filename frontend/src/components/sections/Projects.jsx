import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { projects } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="work" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <Pill>PORTFOLIO WORK</Pill>
              <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl lg:text-6xl">
                SELECTED PROJECTS
              </h2>
            </div>
            <p className="max-w-sm text-sm text-brand-muted">
              Full-stack builds, AI assistants, and developer workflows engineered for speed and clarity.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08}>
              <motion.article
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="group relative flex h-full flex-col overflow-hidden rounded-card border border-[#E5E5E0] bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
              >
                {/* 16:10 Project Thumbnail */}
                <div
                  data-cursor="VIEW"
                  className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#141414]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Floating View Badge */}
                  <motion.div
                    initial={false}
                    animate={{
                      opacity: hoveredId === project.id ? 1 : 0,
                      scale: hoveredId === project.id ? 1 : 0.85,
                    }}
                    transition={{ duration: 0.2 }}
                    className="pointer-events-none absolute right-3 top-3 rounded-pill bg-brand-orange px-3 py-1 font-mono text-[11px] font-semibold uppercase text-white shadow"
                  >
                    View
                  </motion.div>
                </div>

                {/* Metadata */}
                <div className="mt-5 flex flex-1 flex-col justify-between px-1 pb-1">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-brand-orange">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="rounded-pill bg-[#0B0B0B] px-2.5 py-0.5 font-mono text-[10px] text-white">
                          FEATURED
                        </span>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-extrabold leading-snug text-[#0B0B0B]">
                      {project.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-brand-muted">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-pill border border-[#E5E5E0] bg-[#F5F5F3] px-2.5 py-1 font-mono text-[11px] text-[#0B0B0B]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[#E5E5E0] pt-4">
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-pill bg-[#0B0B0B] px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-orange"
                        >
                          Live Demo
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-pill border border-[#E5E5E0] px-4 py-2 text-xs font-semibold text-[#0B0B0B] transition hover:border-[#0B0B0B]"
                        >
                          <Github className="h-3.5 w-3.5" />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
