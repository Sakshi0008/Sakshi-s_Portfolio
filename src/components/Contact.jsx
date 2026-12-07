import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { TodoLink } from './TodoHelpers';
import { IS_DEV, isTodo } from '../utils/todo';

export function Contact({ profile }) {
  const [copied, setCopied] = useState(false);

  const emailMissing = isTodo(profile.links.email);
  const emailHref = emailMissing
    ? profile.links.email
    : `mailto:${profile.links.email}`;

  const handleCopyEmail = async () => {
    if (emailMissing) return;
    try {
      await navigator.clipboard.writeText(profile.links.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = profile.links.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'absolute';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <SectionHeading
        index="08"
        title="Contact"
        subtitle="Open to software engineering and AI/ML opportunities. Reach out via email or LinkedIn."
      />

      {/* Open Capsule Action Dock (no outer rectangle box) */}
      <div className="flex flex-wrap items-center gap-3.5">
        {!emailMissing ? (
          <>
            <TodoLink
              href={emailHref}
              external={false}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-slate-900 to-slate-700 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-slate-900/20 transition-all hover:-translate-y-0.5 active:scale-95 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{profile.links.email}</span>
            </TodoLink>

            <motion.button
              whileTap={{ scale: 0.94 }}
              whileHover={{ y: -2 }}
              type="button"
              onClick={handleCopyEmail}
              aria-label={`Copy email address ${profile.links.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-5 py-3 font-mono text-xs font-medium text-[#090B10] shadow-sm transition-colors hover:border-slate-500 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4 text-sky-600 dark:text-cyan-300" aria-hidden="true" />
                  <span>Copy email</span>
                </>
              )}
            </motion.button>
          </>
        ) : IS_DEV ? (
          <TodoLink href={emailHref} external={false}>
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Email</span>
          </TodoLink>
        ) : null}

        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-5 py-3 text-sm font-medium text-[#090B10] shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-500 active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          <span>github.com/{profile.githubUsername}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <TodoLink
          href={profile.links.linkedin}
          className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-white px-5 py-3 text-sm font-medium text-[#090B10] shadow-sm transition-all hover:-translate-y-0.5 hover:border-slate-500 active:scale-95 dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:hover:border-slate-400"
        >
          <Linkedin className="h-4 w-4" aria-hidden="true" />
          <span>LinkedIn</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </TodoLink>
      </div>

      <span className="sr-only" aria-live="polite">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </section>
  );
}
