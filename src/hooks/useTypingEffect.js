import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

export function useTypingEffect(phrases = [], { typeSpeed = 48, deleteSpeed = 28, pauseMs = 2000 } = {}) {
  const reducedMotion = useReducedMotion();
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [text, setText] = useState(phrases[0] || '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (!phrases.length) return undefined;
    if (reducedMotion) {
      setText(phrases[0]);
      return undefined;
    }

    const current = phrases[phraseIndex % phrases.length];

    let timeout;
    if (!isDeleting && text === current) {
      timeout = window.setTimeout(() => setIsDeleting(true), pauseMs);
    } else if (isDeleting && text === '') {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % phrases.length);
    } else {
      const nextText = isDeleting
        ? current.slice(0, Math.max(0, text.length - 1))
        : current.slice(0, text.length + 1);
      timeout = window.setTimeout(
        () => setText(nextText),
        isDeleting ? deleteSpeed : typeSpeed
      );
    }

    return () => window.clearTimeout(timeout);
  }, [phrases, phraseIndex, text, isDeleting, typeSpeed, deleteSpeed, pauseMs, reducedMotion]);

  return { text: reducedMotion ? phrases[0] || '' : text, reducedMotion };
}
