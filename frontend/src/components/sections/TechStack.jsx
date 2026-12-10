import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGraphql,
  SiJavascript,
  SiMongodb,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from 'react-icons/si';
import { techStack } from '../../data/portfolio';
import Marquee from '../ui/Marquee';

const ICON_MAP = {
  SiReact,
  SiTypescript,
  SiFastapi,
  SiPython,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGraphql,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiVercel,
};

export default function TechStack() {
  return (
    <section
      aria-label="Tech stack"
      className="border-b border-[#E5E5E0] bg-white py-7"
    >
      <div className="mx-auto flex max-w-[1360px] flex-col gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-10 lg:px-12">
        <div className="shrink-0">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0B0B]">
            CORE TECH STACK
          </p>
          <p className="text-xs text-brand-muted">Production tools & frameworks</p>
        </div>

        <div className="min-w-0 flex-1">
          <Marquee
            items={techStack}
            renderItem={(item) => {
              const Icon = ICON_MAP[item.icon];
              return (
                <div className="flex items-center gap-2.5 rounded-pill border border-[#E5E5E0] bg-[#F5F5F3]/70 px-4 py-2 text-[#0B0B0B]/80 transition hover:border-brand-orange hover:text-[#0B0B0B]">
                  {Icon && <Icon className="h-4 w-4 text-[#0B0B0B]" aria-hidden="true" />}
                  <span className="font-display text-sm font-bold tracking-tight">
                    {item.name}
                  </span>
                </div>
              );
            }}
          />
        </div>
      </div>
    </section>
  );
}
