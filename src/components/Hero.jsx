import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  GitBranch,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Terminal,
} from 'lucide-react';
import { TodoLink, TodoText } from './TodoHelpers';
import { TechCard } from './TechCard';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { useGitHubRepos } from '../hooks/useGitHubRepos';

const CONSOLE_TABS = [
  { id: 'profile', label: 'profile.json' },
  { id: 'metrics', label: 'highlights.log' },
  { id: 'github', label: 'git.pulse' },
];

export function Hero({
  profile,
  about,
  projectCount,
  publicationCount,
  certificationCount,
  fallbackRepos,
  onOpenChat,
}) {
  const [activeTab, setActiveTab] = useState('profile');

  const typingPhrases = useMemo(
    () => [
      profile.tagline,
      'REST APIs, JWT auth & real-time systems.',
      'Applied AI/ML pipelines & security tooling.',
      'Data Structures, OOP, DBMS & System Design.',
    ],
    [profile.tagline]
  );

  const { text: typedText, reducedMotion } = useTypingEffect(typingPhrases);
  const { repos: ghRepos, status: ghStatus } = useGitHubRepos(
    profile.githubUsername,
    fallbackRepos
  );

  return (
    <section
      id="top"
      className="hero-aurora relative border-b border-[#CFD6E2] py-14 dark:border-[#232734] sm:py-20 lg:py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12"
      >
        {/* Left: Asymmetric Editorial / Technical Intro */}
        <div className="lg:col-span-7">
          <a
            href="#contact"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-800 transition-colors hover:bg-emerald-500/20 dark:border-emerald-400/35 dark:bg-emerald-500/10 dark:text-emerald-300 dark:hover:border-emerald-400/60"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to opportunities</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <h1 className="text-4xl font-bold tracking-tight text-[#090B10] dark:text-[#F4F6FA] sm:text-5xl lg:text-6xl">
            <span className="bg-gradient-to-r from-slate-950 via-slate-700 to-sky-700 bg-clip-text text-transparent dark:from-white dark:via-slate-200 dark:to-sky-300">
              {profile.name}
            </span>
          </h1>

          <p className="mt-3 text-lg font-medium text-sky-700 dark:text-cyan-300 sm:text-xl">
            {profile.role}
          </p>

          {/* Dynamic Typing Focus Line */}
          <div className="mt-4 min-h-[3.25rem]">
            <p className="max-w-xl font-mono text-sm leading-relaxed text-[#475569] dark:text-[#9CA3B4] sm:text-base">
              <span className="mr-2 text-cyan-600 dark:text-cyan-400" aria-hidden="true">
                &gt;
              </span>
              <span>{typedText}</span>
              {!reducedMotion ? (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-4 w-2 animate-pulse bg-[#090B10] align-middle dark:bg-cyan-300"
                />
              ) : null}
            </p>
            {profile.tagline && profile.tagline.startsWith('[TODO') ? (
              <div className="mt-2">
                <TodoText value={profile.tagline} />
              </div>
            ) : null}
          </div>

          {/* Capsule Pill Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <TodoLink
              href={profile.links.resume}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-all hover:-translate-y-0.5 active:scale-95 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507] dark:shadow-white/10"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </TodoLink>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-4 py-2.5 text-sm font-medium text-[#090B10] transition-all hover:border-slate-500 active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <TodoLink
              href={profile.links.linkedin}
              className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-4 py-2.5 text-sm font-medium text-[#090B10] transition-all hover:border-slate-500 active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </TodoLink>

            <motion.button
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => onOpenChat()}
              className="inline-flex items-center gap-2 rounded-full border border-sky-600/35 bg-sky-500/15 px-4 py-2.5 text-sm font-semibold text-sky-900 transition-colors hover:bg-sky-500/25 dark:border-cyan-400/40 dark:bg-cyan-500/15 dark:text-cyan-300 dark:hover:bg-cyan-500/25"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ask my AI</span>
            </motion.button>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-4 py-2.5 text-sm font-medium text-[#475569] transition-all hover:border-slate-500 hover:text-[#090B10] active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Contact</span>
            </a>
          </div>
        </div>

        {/* Right: Sculpted Rounded-3xl Hardware Console */}
        <TechCard
          as="aside"
          aria-label="Interactive developer console"
          className="!rounded-3xl shadow-lg shadow-slate-900/[0.06] dark:shadow-black/50 lg:col-span-5"
        >
          {/* Terminal Title Bar */}
          <div className="bg-dot-matrix flex items-center justify-between border-b border-[#CFD6E2] bg-[#E6EAF2] px-5 py-3 dark:border-[#232734] dark:bg-[#07080C]">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
              <Terminal className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
              <span className="font-mono text-[11px] font-medium text-[#475569] dark:text-[#9CA3B4]">
                sakshi@vit-pune:~
              </span>
            </div>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            </div>
          </div>

          {/* Pill Tabs */}
          <div
            role="tablist"
            aria-label="Console views"
            className="flex flex-wrap items-center gap-1.5 border-b border-[#CFD6E2] bg-[#ECEFF4]/70 px-3 py-2.5 dark:border-[#232734] dark:bg-[#07080C]/70 sm:px-4"
          >
            {CONSOLE_TABS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium transition-colors sm:px-3 ${
                    selected
                      ? 'bg-[#090B10] text-white dark:bg-slate-100 dark:text-[#050507]'
                      : 'text-[#475569] hover:text-[#090B10] dark:text-[#9CA3B4] dark:hover:text-[#F4F6FA]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panels */}
          <div className="p-5">
            {activeTab === 'profile' ? (
              <dl className="space-y-3.5 text-sm">
                <div className="flex flex-col gap-0.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                    Institution
                  </dt>
                  <dd className="font-medium text-[#090B10] dark:text-[#F4F6FA]">
                    {about.institution}
                  </dd>
                </div>

                <div className="flex flex-col gap-0.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                    Degree
                  </dt>
                  <dd className="font-medium text-[#090B10] dark:text-[#F4F6FA]">
                    {about.degree}
                  </dd>
                </div>

                <div className="grid grid-cols-3 gap-3 border-t border-[#CFD6E2] pt-3 dark:border-[#232734]">
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                      Grad
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                      {about.graduationYear}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                      CGPA
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-sky-700 dark:text-cyan-300">
                      {about.cgpa}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                      Base
                    </dt>
                    <dd className="mt-0.5 font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-300">
                      Pune
                    </dd>
                  </div>
                </div>
              </dl>
            ) : null}

            {activeTab === 'metrics' ? (
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#projects"
                  className="rounded-2xl border border-[#CFD6E2] bg-[#ECEFF4] p-3 transition-colors hover:border-sky-500/60 dark:border-[#232734] dark:bg-[#07080C] dark:hover:border-cyan-400/60"
                >
                  <p className="font-mono text-2xl font-bold text-sky-700 dark:text-cyan-300">
                    {projectCount}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                    Projects built
                  </p>
                </a>
                <a
                  href="#publications"
                  className="rounded-2xl border border-[#CFD6E2] bg-[#ECEFF4] p-3 transition-colors hover:border-emerald-500/60 dark:border-[#232734] dark:bg-[#07080C] dark:hover:border-emerald-400/60"
                >
                  <p className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-300">
                    {publicationCount}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                    Co-authored papers
                  </p>
                </a>
                <a
                  href="#publications"
                  className="rounded-2xl border border-[#CFD6E2] bg-[#ECEFF4] p-3 transition-colors hover:border-amber-500/60 dark:border-[#232734] dark:bg-[#07080C] dark:hover:border-amber-400/60"
                >
                  <p className="font-mono text-2xl font-bold text-amber-700 dark:text-amber-300">
                    {certificationCount}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                    Certifications
                  </p>
                </a>
                <a
                  href="#leadership"
                  className="rounded-2xl border border-[#CFD6E2] bg-[#ECEFF4] p-3 transition-colors hover:border-indigo-500/60 dark:border-[#232734] dark:bg-[#07080C] dark:hover:border-indigo-400/60"
                >
                  <p className="font-mono text-2xl font-bold text-indigo-700 dark:text-indigo-300">
                    300+
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                    Students impacted
                  </p>
                </a>
              </div>
            ) : null}

            {activeTab === 'github' ? (
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#475569] dark:text-[#9CA3B4]">
                    <GitBranch className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                    <span>@{profile.githubUsername}</span>
                  </span>
                  <span className="rounded-full border border-[#CFD6E2] bg-[#ECEFF4] px-2 py-0.5 font-mono text-[10px] text-[#475569] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4]">
                    {ghStatus === 'live'
                      ? 'LIVE API'
                      : ghStatus === 'cached'
                      ? 'CACHED'
                      : ghStatus === 'loading'
                      ? 'FETCHING'
                      : 'PORTFOLIO'}
                  </span>
                </div>
                <ul className="space-y-2">
                  {ghRepos.slice(0, 3).map((repo) => (
                    <li key={repo.id || repo.name}>
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-2 rounded-2xl border border-[#CFD6E2] bg-[#ECEFF4] px-3.5 py-2 transition-colors hover:border-sky-500/60 dark:border-[#232734] dark:bg-[#07080C] dark:hover:border-cyan-400/60"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-medium text-[#090B10] dark:text-[#F4F6FA]">
                            {repo.name}
                          </p>
                          {repo.language ? (
                            <p className="font-mono text-[10px] text-sky-700 dark:text-cyan-300">
                              {repo.language}
                            </p>
                          ) : null}
                        </div>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-[#9CA3B4]"
                          aria-hidden="true"
                        />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </TechCard>
      </motion.div>
    </section>
  );
}
