import { GraduationCap } from 'lucide-react';
import { education } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';

export default function Education() {
  return (
    <section id="education" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <Pill>ACADEMICS</Pill>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl">
            EDUCATION & CREDENTIALS
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {education.map((edu, idx) => (
            <Reveal key={edu.degree} delay={idx * 0.08}>
              <div className="flex h-full flex-col justify-between rounded-card border border-[#E5E5E0] bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange">
                      <GraduationCap className="h-4 w-4" />
                    </span>
                    <span className="font-mono text-xs text-brand-muted">
                      {edu.start} — {edu.end}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-extrabold leading-snug text-[#0B0B0B]">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-brand-muted">{edu.institute}</p>

                  {edu.highlights && (
                    <p className="mt-4 text-xs leading-relaxed text-brand-muted">
                      {edu.highlights}
                    </p>
                  )}
                </div>

                <div className="mt-6 border-t border-[#E5E5E0] pt-4">
                  <span className="inline-block rounded-pill bg-[#0B0B0B] px-3.5 py-1 font-mono text-xs font-semibold text-white">
                    {edu.score}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
