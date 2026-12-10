import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Copy, Download, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../../data/portfolio';
import Pill from '../ui/Pill';
import Reveal from '../ui/Reveal';
import Button from '../ui/Button';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1360px]">
        <Reveal>
          {/* Gradient atmospheric container matching reference left panel */}
          <div className="relative overflow-hidden rounded-[24px] bg-[#140B09] p-6 text-white shadow-card sm:p-10 lg:p-14">
            {/* Warm orange + crimson ambient glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-orange/45 blur-[110px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-[#B92B5D]/35 blur-[120px]"
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Left White Card ("Reach Out to Me") */}
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl bg-white text-[#0B0B0B] shadow-card">
                  {/* Dark gradient card header matching reference */}
                  <div className="bg-gradient-to-r from-[#581811] via-[#7A2018] to-[#230B10] px-6 py-7 text-center text-white">
                    <p className="font-display text-lg font-bold tracking-tight">
                      {profile.brand}
                    </p>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-center font-display text-xl font-extrabold">
                      Reach Out to Me
                    </h3>
                    <p className="mt-1.5 text-center text-xs text-brand-muted">
                      Direct contact — no forms, zero friction.
                    </p>

                    <div className="mt-6 space-y-3">
                      <div className="rounded-xl border border-[#E5E5E0] bg-[#F5F5F3] px-4 py-3">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-brand-muted">
                          Email Address
                        </span>
                        <div className="mt-1 flex items-center justify-between gap-2">
                          <span className="truncate text-sm font-semibold">{profile.email}</span>
                          <button
                            type="button"
                            onClick={handleCopyEmail}
                            aria-label="Copy email address"
                            className="inline-flex items-center gap-1 rounded-pill bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B0B0B] shadow-sm transition hover:bg-brand-orange hover:text-white"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3 w-3" />
                                Copied!
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" />
                                Copy
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <Button
                        href={`mailto:${profile.email}?subject=Opportunity%20for%20${encodeURIComponent(profile.name)}`}
                        variant="dark"
                        className="w-full justify-center py-3.5"
                      >
                        <Mail className="h-4 w-4" />
                        Email Me Directly
                      </Button>

                      <a
                        href={profile.resume}
                        download
                        className="flex w-full items-center justify-center gap-2 rounded-pill border border-[#E5E5E0] bg-white px-5 py-3 text-sm font-semibold text-[#0B0B0B] transition hover:border-[#0B0B0B]"
                      >
                        <Download className="h-4 w-4 text-brand-orange" />
                        Download Resume (PDF)
                      </a>
                    </div>

                    {/* Social Links */}
                    <div className="mt-6 flex items-center justify-center gap-3 border-t border-[#E5E5E0] pt-5">
                      <a
                        href={profile.socials.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="GitHub"
                        className="flex h-10 w-10 items-center justify-center rounded-pill border border-[#E5E5E0] text-[#0B0B0B] transition hover:border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                      <a
                        href={profile.socials.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LinkedIn"
                        className="flex h-10 w-10 items-center justify-center rounded-pill border border-[#E5E5E0] text-[#0B0B0B] transition hover:border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                      <a
                        href={profile.socials.leetcode}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="LeetCode"
                        className="flex h-10 w-10 items-center justify-center rounded-pill border border-[#E5E5E0] text-[#0B0B0B] transition hover:border-[#0B0B0B] hover:bg-[#0B0B0B] hover:text-white"
                      >
                        <Code2 className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Bold Editorial CTA */}
              <div className="lg:col-span-7 lg:pl-8">
                <Pill variant="dark">CONTACT ME</Pill>
                <h2 className="mt-5 font-display text-5xl font-black uppercase leading-[0.92] tracking-tight text-white sm:text-6xl lg:text-7xl">
                  LET&apos;S BUILD
                  <br />
                  TOGETHER
                </h2>

                <span
                  aria-hidden="true"
                  className="mt-6 inline-block font-mono text-2xl font-bold text-brand-orange"
                >
                  +
                </span>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">
                  Looking for a developer who can ship clean UI, scalable backends, and practical AI
                  features? Reach out anytime or chat with my AI assistant right above.
                </p>

                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={profile.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-pill bg-brand-orange px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-brand-orangeBright"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
