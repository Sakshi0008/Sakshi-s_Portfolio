import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Bot, Loader2, Send, X } from 'lucide-react';
import { MAX_CHAT_INPUT, SUGGESTED_QUESTIONS } from '../utils/faq';

export function Chatbot({
  isOpen,
  onClose,
  messages,
  input,
  onInputChange,
  onSend,
  isLoading,
  errorMsg,
}) {
  const inputRef = useRef(null);
  const endRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prev =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const wasLauncherTrigger =
      prev?.getAttribute('aria-label') === 'Open Ask about Sakshi assistant';

    inputRef.current?.focus();

    return () => {
      window.requestAnimationFrame(() => {
        const currentActive = document.activeElement;
        const focusWasLost =
          !currentActive ||
          currentActive === document.body ||
          currentActive === document.documentElement;
        if (!focusWasLost) return;

        if (
          prev &&
          prev !== document.body &&
          prev.isConnected &&
          !prev.hasAttribute('disabled') &&
          typeof prev.focus === 'function'
        ) {
          prev.focus();
          return;
        }

        if (wasLauncherTrigger) {
          const launcher = document.querySelector(
            '[aria-label="Open Ask about Sakshi assistant"]'
          );
          if (
            launcher instanceof HTMLElement &&
            launcher.isConnected &&
            !launcher.hasAttribute('disabled')
          ) {
            launcher.focus();
          }
        }
      });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSend(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 sm:bottom-6 sm:right-6">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.section
            key="chat-dialog"
            initial={{ opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            role="dialog"
            aria-modal="false"
            aria-label="Ask about Sakshi"
            className="flex h-[min(32rem,calc(100vh-5rem))] w-[min(24rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-xl border border-[#CFD6E2] bg-white shadow-2xl dark:border-[#232734] dark:bg-[#0C0E13]"
          >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#CFD6E2] bg-[#ECEFF4] px-4 py-3 dark:border-[#232734] dark:bg-[#050507]">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md border border-sky-600/30 bg-sky-500/10 text-sky-700 dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-cyan-300">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-[#090B10] dark:text-[#F4F6FA]">
                  Ask about Sakshi
                </h2>
                <p className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-700 dark:text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                  <span>Online · Portfolio Assistant</span>
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Ask about Sakshi"
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#CFD6E2] bg-white text-[#475569] transition-colors hover:border-slate-500 hover:text-[#090B10] dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#9CA3B4] dark:hover:border-slate-400 dark:hover:text-[#F4F6FA]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 text-sm">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={
                    msg.role === 'user'
                      ? 'max-w-[85%] rounded-lg bg-[#090B10] px-3.5 py-2.5 text-white dark:border dark:border-cyan-400/35 dark:bg-cyan-500/15 dark:text-[#F4F6FA]'
                      : 'max-w-[90%] whitespace-pre-line rounded-lg border border-[#CFD6E2] bg-[#ECEFF4]/70 px-3.5 py-2.5 text-[#090B10] dark:border-[#232734] dark:bg-[#07080C] dark:text-[#F4F6FA]'
                  }
                >
                  {msg.text}
                </div>
                {msg.mode === 'fallback' ? (
                  <span className="mt-1 font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
                    Answered via grounded FAQ fallback
                  </span>
                ) : null}
              </div>
            ))}

            {isLoading ? (
              <div className="flex items-center gap-2 font-mono text-xs text-[#475569] dark:text-[#9CA3B4]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-600 dark:text-cyan-300" />
                <span>Checking portfolio data...</span>
              </div>
            ) : null}

            {errorMsg ? (
              <p
                role="alert"
                className="rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-xs text-amber-800 dark:text-amber-300"
              >
                {errorMsg}
              </p>
            ) : null}

            {/* Suggested Chips */}
            {messages.length <= 1 ? (
              <div className="pt-2">
                <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#475569] dark:text-[#9CA3B4]">
                  Suggested
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={isLoading}
                      onClick={() => onSend(q)}
                      className="rounded-md border border-[#CFD6E2] bg-[#ECEFF4]/60 px-2.5 py-1.5 text-left text-xs text-[#475569] transition-colors hover:border-sky-500/60 hover:text-sky-800 disabled:opacity-50 dark:border-[#232734] dark:bg-[#07080C] dark:text-[#9CA3B4] dark:hover:border-cyan-400/60 dark:hover:text-cyan-300"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div ref={endRef} />
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[#CFD6E2] bg-[#ECEFF4]/70 p-3 dark:border-[#232734] dark:bg-[#07080C]"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="ask-sakshi-input" className="sr-only">
                Ask a question about Sakshi
              </label>
              <input
                ref={inputRef}
                id="ask-sakshi-input"
                type="text"
                value={input}
                onChange={(e) => onInputChange(e.target.value)}
                maxLength={MAX_CHAT_INPUT}
                placeholder="Ask about projects, stack, CGPA..."
                className="flex-1 rounded-lg border border-[#CFD6E2] bg-white px-3 py-2 text-xs text-[#090B10] placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-[#232734] dark:bg-[#0C0E13] dark:text-[#F4F6FA] dark:placeholder:text-[#9CA3B4]/70 dark:focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#090B10] text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-slate-100 dark:text-[#050507] dark:hover:bg-cyan-300"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[10px] text-[#475569] dark:text-[#9CA3B4]">
              <span>Ask about projects, skills &amp; research</span>
              <span>
                {input.length}/{MAX_CHAT_INPUT}
              </span>
            </div>
          </form>
        </motion.section>
      ) : null}
      </AnimatePresence>
    </div>
  );
}

export default Chatbot;
