import { Award, Star } from 'lucide-react';
import { achievements } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';

export default function Achievements() {
  return (
    <section id="achievements" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-24">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          <Pill>RECOGNITION & CERTIFICATIONS</Pill>
          <h2 className="mt-4 font-display text-4xl font-black uppercase leading-[0.95] tracking-tight text-[#0B0B0B] sm:text-5xl">
            ACHIEVEMENTS & ENDORSEMENTS
          </h2>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {achievements.map((item, idx) => (
            <Reveal key={item.title} delay={idx * 0.08}>
              <article className="flex h-full flex-col justify-between rounded-card border border-[#E5E5E0] bg-white p-6 shadow-soft transition-transform duration-300 hover:-translate-y-1">
                <div>
                  {/* 5 orange stars + rating label matching reference testimonial card */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-brand-orange" aria-hidden="true">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-brand-orange" />
                      ))}
                    </div>
                    <span className="font-mono text-[11px] font-semibold text-[#0B0B0B]">
                      {item.rating}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#2C2C2A]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3 border-t border-[#E5E5E0] pt-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B0B0B] text-white">
                    <Award className="h-4 w-4 text-brand-orange" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate font-display text-sm font-bold text-[#0B0B0B]">
                      {item.title}
                    </h3>
                    <p className="truncate font-mono text-[11px] text-brand-muted">
                      {item.issuer} · {item.year}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
