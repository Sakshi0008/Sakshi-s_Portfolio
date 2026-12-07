import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, FileText, Menu, Moon, Sun, X } from 'lucide-react';
import { IS_DEV } from '../utils/todo';
import { TodoLink } from './TodoHelpers';

const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Playground', href: '#playground' },
  { label: 'Publications', href: '#publications' },
  { label: 'Ask AI', href: '#ask-ai' },
  { label: 'Contact', href: '#contact' },
];

function getIstTimeString() {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export function Navbar({ name, resumeUrl, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [istTime, setIstTime] = useState(getIstTimeString);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const id = window.setInterval(() => {
      setIstTime(getIstTimeString());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-[#CFD6E2] bg-[#ECEFF4]/85 backdrop-blur-md dark:border-[#232734] dark:bg-[#050507]/85">
      <nav
        aria-label="Primary navigation"
        className="flex w-full items-center justify-between gap-4 px-5 py-3 sm:px-8 lg:px-12 xl:px-16"
      >
        {/* Left: Name + Live IST Clock */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            className="text-sm font-semibold tracking-tight text-[#090B10] transition-colors hover:text-sky-700 dark:text-[#F4F6FA] dark:hover:text-sky-300 sm:text-base"
          >
            {name}
            <span className="text-sky-600 dark:text-cyan-400">.</span>
          </a>

          <span
            aria-label={`Current Pune time ${istTime} IST`}
            className="hidden items-center gap-1.5 rounded border border-[#CFD6E2] bg-white px-2.5 py-0.5 font-mono text-[11px] tabular-nums text-[#475569] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] sm:inline-flex"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>PUNE · {istTime} IST</span>
          </span>

          {IS_DEV ? (
            <span className="hidden rounded border border-amber-500/40 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300 lg:inline-block">
              DEV
            </span>
          ) : null}
        </div>

        {/* Desktop Links + Resume + Theme Toggle */}
        <div className="hidden items-center gap-5 lg:flex">
          <ul className="flex items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-xs font-medium tracking-wide text-[#475569] transition-colors hover:text-sky-700 dark:text-[#9CA3B4] dark:hover:text-cyan-300"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 border-l border-[#CFD6E2] pl-4 dark:border-[#232734]">
            <TodoLink
              href={resumeUrl}
              className="inline-flex items-center gap-1 rounded-md border border-[#CFD6E2] bg-white px-2.5 py-1.5 font-mono text-xs font-medium text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
            >
              <FileText className="h-3.5 w-3.5 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </TodoLink>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CFD6E2] bg-white text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <TodoLink
            href={resumeUrl}
            className="inline-flex items-center gap-1 rounded-md border border-[#CFD6E2] bg-white px-2.5 py-1.5 font-mono text-[11px] font-medium text-[#090B10] transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3 w-3 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
          </TodoLink>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#CFD6E2] bg-white text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#CFD6E2] bg-white text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Scroll Progress Hairline */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0%' }}
        className="h-[2px] w-full bg-gradient-to-r from-slate-800 via-sky-500 to-emerald-500 dark:from-slate-200 dark:via-cyan-400 dark:to-emerald-400"
      />

      {/* Mobile & Tablet Menu */}
      {mobileOpen ? (
        <div
          id="mobile-nav-menu"
          className="border-t border-[#CFD6E2] bg-[#ECEFF4] px-4 py-4 dark:border-[#232734] dark:bg-[#07080C] lg:hidden"
        >
          <div className="mb-3 flex items-center justify-between font-mono text-[11px] tabular-nums text-[#475569] dark:text-[#9CA3B4] sm:hidden">
            <span>PUNE · {istTime} IST</span>
          </div>
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-md px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-white hover:text-[#090B10] dark:text-[#9CA3B4] dark:hover:bg-[#0C0E13] dark:hover:text-[#F4F6FA]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
