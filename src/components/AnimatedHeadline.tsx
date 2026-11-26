import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP ScrollTrigger plugin once at module initialization
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface AnimatedHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  highlightWords?: string[];
  highlightClassName?: string;
  delay?: number;
  stagger?: number;
  triggerOnScroll?: boolean;
}

/**
 * GSAP Word-Wrap Masked Line Reveal Component
 * Fixes the classic SplitText / word-wrap gap collapse bug by using an inline-flex
 * flex-wrap container with explicit em-based column gap (gap-x-[0.28em]) and
 * vertical descender padding (py-[0.08em] -my-[0.08em]) inside each overflow-hidden mask.
 */
export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  text,
  as: Tag = 'h2',
  className = '',
  highlightWords = [],
  highlightClassName = 'text-[#F26522]',
  delay = 0,
  stagger = 0.035,
  triggerOnScroll = true,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wordInners = el.querySelectorAll<HTMLElement>('.gsap-word-inner');
    if (!wordInners.length || prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(wordInners, {
        yPercent: 110,
        rotateZ: 1.5,
        opacity: 0,
      });

      gsap.to(wordInners, {
        yPercent: 0,
        rotateZ: 0,
        opacity: 1,
        duration: 0.75,
        stagger,
        delay,
        ease: 'power3.out',
        scrollTrigger: triggerOnScroll
          ? {
              trigger: el,
              start: 'top 86%',
              toggleActions: 'play none none none',
            }
          : undefined,
      });
    }, el);

    return () => ctx.revert();
  }, [text, delay, stagger, triggerOnScroll]);

  const words = text.trim().split(/\s+/);

  return (
    <Tag
      ref={containerRef as React.RefObject<any>}
      aria-label={text}
      className={`flex flex-wrap items-baseline gap-x-[0.28em] gap-y-[0.06em] [text-wrap:balance] ${className}`}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,—–:;!?]/g, '');
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase() === cleanWord.toLowerCase() || hw.toLowerCase() === word.toLowerCase()
        );
        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom py-[0.08em] -my-[0.08em]"
          >
            <span
              className={`gsap-word-inner inline-block will-change-transform ${
                isHighlighted ? highlightClassName : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
};
