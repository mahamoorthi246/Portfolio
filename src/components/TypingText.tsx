import { useEffect, useState } from 'react';

interface TypingTextProps {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
}

export function TypingText({
  phrases,
  typingSpeed = 68,
  deletingSpeed = 40,
  pauseDuration = 1600,
}: TypingTextProps) {
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = phrases[phraseIndex];

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          const next = currentPhrase.slice(0, displayText.length + 1);
          setDisplayText(next);
          if (next === currentPhrase) {
            setTimeout(() => setIsDeleting(true), pauseDuration);
          }
        } else {
          const next = currentPhrase.slice(0, displayText.length - 1);
          setDisplayText(next);
          if (next === '') {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % phrases.length);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, phraseIndex, phrases, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className="inline-flex min-h-[1.5em] items-center">
      <span className="font-semibold text-[#111111]">{displayText}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-[1.1em] w-[2px] animate-pulse bg-[#111111]"
      />
    </span>
  );
}
