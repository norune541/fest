import type { ReactNode } from 'react';
import type { CSSProperties } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: 'left' | 'right' | 'up';
};

export function ScrollReveal({ children, className = '', delay = 0, direction = 'up' }: ScrollRevealProps) {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();

  return (
    <div ref={ref} style={{ '--welcome-reveal-delay': `${delay}ms` } as CSSProperties} className={`welcome-reveal welcome-reveal-from-${direction} ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
