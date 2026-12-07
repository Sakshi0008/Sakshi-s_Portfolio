import { Github, Linkedin, Mail } from 'lucide-react';
import { TodoLink } from './TodoHelpers';
import { isTodo } from '../utils/todo';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Playground', href: '#playground' },
  { label: 'Publications', href: '#publications' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Ask my AI', href: '#ask-ai' },
  { label: 'Contact', href: '#contact' },
];

export function Footer({ profile }) {
  const emailHref = isTodo(profile.links.email)
    ? profile.links.email
    : `mailto:${profile.links.email}`;

  return (
    <footer className="border-t border-[#CFD6E2] bg-[#ECEFF4]/90 py-10 dark:border-[#232734] dark:bg-[#050507]/90">
      <div className="flex w-full flex-col gap-6 px-5 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-[#E6EDF7]">
              {profile.name}
            </p>
            <p className="mt-1 font-mono text-xs text-slate-500 dark:text-[#94A3C0]">
              {profile.role} · {profile.location}
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap gap-x-5 gap-y-2">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="font-mono text-xs text-slate-600 transition-colors hover:text-blue-700 dark:text-[#94A3C0] dark:hover:text-[#7DD3FC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-[#CFD6E2] pt-6 dark:border-[#232734] sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-[#94A3C0]">
            <TodoLink
              href={emailHref}
              external={false}
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-blue-700 dark:hover:text-[#7DD3FC]"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isTodo(profile.links.email) ? 'Email' : profile.links.email}</span>
            </TodoLink>

            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-blue-700 dark:hover:text-[#7DD3FC]"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <TodoLink
              href={profile.links.linkedin}
              className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-blue-700 dark:hover:text-[#7DD3FC]"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>LinkedIn</span>
            </TodoLink>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs text-slate-500 dark:text-[#94A3C0]">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <a
              href="#top"
              className="transition-colors hover:text-blue-700 dark:hover:text-[#7DD3FC]"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
