import type { ReactNode } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
};

export function ScrollReveal({ children, className = '' }: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} className={`motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:translate-y-0 ${isVisible ? 'animate-in fade-in slide-in-from-bottom-4 duration-700 fill-mode-both' : 'translate-y-4 opacity-0'} ${className}`}>
      {children}
    </div>
  );
}
