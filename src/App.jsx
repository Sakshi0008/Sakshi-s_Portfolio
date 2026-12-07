import { Suspense, lazy, useCallback, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MessageSquare } from 'lucide-react';
import { portfolio } from './data/portfolio';
import { useTheme } from './hooks/useTheme';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { RoleLens } from './components/RoleLens';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Publications } from './components/Publications';
import { Leadership } from './components/Leadership';
import { AskAI } from './components/AskAI';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TapPulse } from './components/TapPulse';
import { MAX_CHAT_INPUT, getFallbackFaqAnswer } from './utils/faq';

const LazyChatbot = lazy(() => import('./components/Chatbot'));
const LazyPlayground = lazy(() => import('./components/Playground'));

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'assistant',
    text: `Hi! I'm the "Ask about Sakshi" assistant. Ask me about Sakshi's projects, tech stack, education, publications, or leadership—answered strictly from her portfolio data.`,
  },
];

export default function App() {
  const { theme, toggleTheme } = useTheme();

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedRole, setSelectedRole] = useState(null);
  const [selectedSkill, setSelectedSkill] = useState(null);
  const chatLauncherRef = useRef(null);
  const chatOpenerRef = useRef(null);
  const chatWasLauncherRef = useRef(false);

  const allProjects = useMemo(
    () => [...portfolio.featuredProjects, ...portfolio.otherProjects],
    []
  );

  const fallbackRepos = useMemo(
    () =>
      allProjects
        .filter((p) => p.repoUrl && p.repoUrl.startsWith('https://github.com/'))
        .slice(0, 3)
        .map((p) => ({
          id: p.id,
          name: p.title,
          language: p.stack?.[0] || null,
          url: p.repoUrl,
        })),
    [allProjects]
  );

  const captureChatOpener = useCallback(() => {
    if (chatOpen) return;
    const activeEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (chatLauncherRef.current && activeEl === chatLauncherRef.current) {
      chatWasLauncherRef.current = true;
      chatOpenerRef.current = null;
    } else {
      chatWasLauncherRef.current = false;
      chatOpenerRef.current = activeEl && activeEl !== document.body ? activeEl : null;
    }
  }, [chatOpen]);

  const handleOpenChat = useCallback(() => {
    captureChatOpener();
    setChatOpen(true);
  }, [captureChatOpener]);

  const handleCloseChat = useCallback(() => {
    const opener = chatOpenerRef.current;
    const wasLauncher = chatWasLauncherRef.current;
    chatOpenerRef.current = null;
    chatWasLauncherRef.current = false;
    setChatOpen(false);

    window.requestAnimationFrame(() => {
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      const activeEl = document.activeElement;
      const shouldRestore =
        !activeEl ||
        activeEl === document.body ||
        activeEl === document.documentElement;
      if (!shouldRestore) return;

      const target = wasLauncher ? chatLauncherRef.current : opener;
      if (
        target instanceof HTMLElement &&
        target.isConnected &&
        !target.hasAttribute('disabled') &&
        typeof target.focus === 'function'
      ) {
        target.focus();
      }
    });
  }, []);

  const handleClearSkill = useCallback(() => {
    setSelectedSkill(null);
  }, []);

  const handleSelectRole = useCallback((roleId) => {
    setSelectedRole((prev) => (prev === roleId ? null : roleId));
    setSelectedSkill(null);
  }, []);

  const handleClearRole = useCallback(() => {
    setSelectedRole(null);
    setSelectedSkill(null);
  }, []);

  const handleSelectSkill = useCallback((skill) => {
    setSelectedSkill((prev) => {
      const next = prev === skill ? null : skill;
      if (next) {
        const el = document.getElementById('projects');
        if (el) {
          const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
          el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
        }
      }
      return next;
    });
  }, []);

  const handleSendChat = useCallback(async (rawText) => {
    const trimmed = (rawText || '').trim();
    if (!trimmed) return;
    if (trimmed.length > MAX_CHAT_INPUT) {
      setErrorMsg(`Please keep questions under ${MAX_CHAT_INPUT} characters.`);
      return;
    }

    captureChatOpener();
    setChatOpen(true);
    setErrorMsg('');
    setChatInput('');

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed }),
      });

      if (response.status === 429) {
        const data = await response.json().catch(() => ({}));
        setErrorMsg(
          data.error || 'Rate limit reached. Please wait a minute and try again.'
        );
        return;
      }

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const replyText =
        typeof data.reply === 'string' && data.reply.trim()
          ? data.reply.trim()
          : getFallbackFaqAnswer(trimmed);

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: replyText,
          mode: data.mode === 'fallback' ? 'fallback' : 'gemini',
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: getFallbackFaqAnswer(trimmed),
          mode: 'fallback',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }, [captureChatOpener]);

  return (
    <MotionConfig reducedMotion="user">
      <TapPulse />
      <div className="bg-tech-grid min-h-screen bg-[#ECEFF4] text-[#090B10] transition-colors duration-200 dark:bg-[#050507] dark:text-[#F4F6FA]">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar
          name={portfolio.profile.name}
          resumeUrl={portfolio.profile.links.resume}
          theme={theme}
          onToggleTheme={toggleTheme}
        />

        <main id="main-content" className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
          <Hero
            profile={portfolio.profile}
            about={portfolio.about}
            projectCount={allProjects.length}
            publicationCount={portfolio.publications.length}
            certificationCount={(portfolio.certifications || []).length}
            fallbackRepos={fallbackRepos}
            onOpenChat={handleOpenChat}
          />
          <About about={portfolio.about} />
          <RoleLens
            selectedRole={selectedRole}
            onSelectRole={handleSelectRole}
            onClearRole={handleClearRole}
            totalProjectCount={allProjects.length}
          />
          <Projects
            featuredProjects={portfolio.featuredProjects}
            otherProjects={portfolio.otherProjects}
            selectedRole={selectedRole}
            onClearRole={handleClearRole}
            selectedSkill={selectedSkill}
            onClearSkill={handleClearSkill}
          />
          <Skills
            skills={portfolio.skills}
            allProjects={allProjects}
            selectedRole={selectedRole}
            onClearRole={handleClearRole}
            selectedSkill={selectedSkill}
            onSelectSkill={handleSelectSkill}
          />
          <Suspense fallback={<div id="playground" className="min-h-[320px] border-b border-[#CFD6E2] py-16 dark:border-[#232734]" />}>
            <LazyPlayground />
          </Suspense>
          <Publications
            publications={portfolio.publications}
            certifications={portfolio.certifications}
          />
          <Leadership leadership={portfolio.leadership} />
          <AskAI
            onAskQuestion={handleSendChat}
            onOpenChat={handleOpenChat}
          />
          <Contact profile={portfolio.profile} />
        </main>

        <Footer profile={portfolio.profile} />

        {chatOpen ? (
          <Suspense fallback={null}>
            <LazyChatbot
              isOpen={chatOpen}
              onClose={handleCloseChat}
              messages={messages}
              input={chatInput}
              onInputChange={setChatInput}
              onSend={handleSendChat}
              isLoading={isLoading}
              errorMsg={errorMsg}
            />
          </Suspense>
        ) : (
          <div className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6">
            <button
              ref={chatLauncherRef}
              type="button"
              onClick={handleOpenChat}
              aria-label="Open Ask about Sakshi assistant"
              className="inline-flex items-center gap-2 rounded-full border border-[#CFD6E2] bg-gradient-to-r from-slate-900 to-slate-700 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-slate-900/25 transition-transform hover:-translate-y-0.5 active:scale-95 dark:border-slate-500/40 dark:from-slate-100 dark:to-slate-300 dark:text-[#050507]"
            >
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              <span>Ask about Sakshi</span>
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
}
