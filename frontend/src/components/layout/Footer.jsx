import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/portfolio';
import { scrollToSection } from '../../hooks/useLenis';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0B] px-5 pb-10 pt-16 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1360px]">
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-brand-orange">
              {profile.availability}
            </p>
            <h2 className="mt-3 font-display text-5xl font-black uppercase tracking-tight sm:text-7xl lg:text-8xl">
              {profile.name}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/70 transition hover:text-white"
            >
              GitHub
            </a>
            <a
              href={profile.socials.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/70 transition hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.socials.leetcode}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/70 transition hover:text-white"
            >
              LeetCode
            </a>
            <button
              type="button"
              onClick={() => scrollToSection('#home')}
              aria-label="Back to top"
              className="ml-2 inline-flex h-10 w-10 items-center justify-center rounded-pill border border-white/15 bg-white/5 text-white transition hover:border-brand-orange hover:bg-brand-orange"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>
            © {year} {profile.name}. Built with React, Tailwind, Framer Motion & Ask My AI.
          </p>
          <p className="font-mono">{profile.location}</p>
        </div>
      </div>
    </footer>
  );
}
