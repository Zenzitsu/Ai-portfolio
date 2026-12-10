import { profile, stats } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Counter from '../ui/Counter';
import Reveal from '../ui/Reveal';

export default function About() {
  return (
    <section id="about" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1360px]">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Headline & Bio */}
          <div className="lg:col-span-5">
            <Reveal>
              <Pill>{profile.aboutPill}</Pill>
              <h2 className="mt-5 font-display text-4xl font-black uppercase leading-[0.96] tracking-tight text-[#0B0B0B] sm:text-5xl lg:text-6xl">
                {profile.aboutHeadline}
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-brand-muted">
                {profile.aboutBio}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-[#0B0B0B]">
                <span className="rounded-pill border border-[#E5E5E0] bg-white px-3.5 py-1.5">
                  📍 {profile.location}
                </span>
                <span className="rounded-pill border border-[#E5E5E0] bg-white px-3.5 py-1.5">
                  ⚡ {profile.availability}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Bento Stat Cards (matches reference 7+ / 98% cards) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {stats.map((item, idx) => (
              <Reveal key={item.label} delay={idx * 0.08}>
                <div className="flex h-full flex-col justify-between rounded-card border border-[#E5E5E0] bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-[#0B0B0B]/25">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-brand-orange" />
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-muted">
                      {item.label}
                    </span>
                  </div>

                  <div className="my-6 font-display text-5xl font-black tracking-tight text-[#0B0B0B] sm:text-6xl">
                    <Counter
                      value={item.value}
                      decimals={item.decimals || 0}
                      suffix={item.suffix || ''}
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-brand-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
