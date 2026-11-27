import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { IMAGES } from '../data/rahulData';

export interface VideoSlideItem {
  id: string;
  slideNum: string;
  badge: string;
  titleLine1: string;
  titleLine2: string;
  subtitle: string;
  videoUrl: string;
  fallbackVideoUrl: string;
  posterUrl: string;
  specsTag: string;
  verticalCaption: string;
  primaryCtaLabel: string;
  secondaryCtaLabel: string;
  secondaryCapabilityId?: string;
}

const HERO_VIDEO_SLIDES: VideoSlideItem[] = [
  {
    id: 'cnc-vmc-machining',
    slideNum: '01',
    badge: 'VADODARA · ESTABLISHED 1995',
    titleLine1: 'Precision begins',
    titleLine2: 'with possibility.',
    subtitle:
      'Precision Metal & Plastic Components, Moulds, Dies & VMC Job Works in Makarpura GIDC since 1995.',
    videoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/0/09/Machining_NICER%E2%80%99s_Patches_%28SVS14610_-_Machine_Shop_B-roll_Part_2_Slow_Motion%29.webm/Machining_NICER%E2%80%99s_Patches_%28SVS14610_-_Machine_Shop_B-roll_Part_2_Slow_Motion%29.webm.1080p.vp9.webm',
    fallbackVideoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/8/86/CNC_lathe.webm',
    posterUrl: IMAGES.shopVmcHall,
    specsTag: '4× VMC CENTERS (UP TO 1050×600×600 MM) · BFW & COSMOS',
    verticalCaption: 'ILLUSTRATIVE MACHINING FOOTAGE',
    primaryCtaLabel: 'Request a quote',
    secondaryCtaLabel: 'Explore capabilities',
    secondaryCapabilityId: 'vmc-cnc-machining',
  },
  {
    id: 'wire-cut-edm-tooling',
    slideNum: '02',
    badge: '5× CNC WIRE CUT · 3× SPARK EDM',
    titleLine1: 'Micron-level accuracy',
    titleLine2: 'in every tool & die.',
    subtitle:
      'In-house Electronica & Hi-Tech CNC Wire Cut fleet paired with Press Tools, Jigs, Fixtures & VMM-CMM optical inspection.',
    videoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/8/86/CNC_lathe.webm',
    fallbackVideoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/transcoded/a/a4/Denford_Novaturn_CNC_Lathe_%28video%29_-_Nottingham_Hackspace.webm/Denford_Novaturn_CNC_Lathe_%28video%29_-_Nottingham_Hackspace.webm.480p.vp9.webm',
    posterUrl: IMAGES.shopWireCutHall,
    specsTag: '5× CNC WIRE CUT (400×300×200 MM) · VMM-CMM METROLOGY',
    verticalCaption: 'PRECISION CNC & TOOL ROOM FOOTAGE',
    primaryCtaLabel: 'Request a quote',
    secondaryCtaLabel: 'Explore capabilities',
    secondaryCapabilityId: 'wire-cut-spark-edm',
  },
  {
    id: 'plastic-moulds-molding',
    slideNum: '03',
    badge: '100T TO 200T IN-HOUSE MOLDING',
    titleLine1: 'Concept to T0/T1 trials',
    titleLine2: 'under one roof.',
    subtitle:
      'Plastic Injection Moulds, Rubber Moulds & turnkey batch production on Yizumi 200T, Yizumi 160T & Gold Coin 100T machines.',
    videoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/9/9f/Gigaset_Cordless_Telephone_Production_II_-_Engel_Injection_Moulding_Machine.webm',
    fallbackVideoUrl:
      'https://upload.wikimedia.org/wikipedia/commons/8/86/CNC_lathe.webm',
    posterUrl: IMAGES.shopMoldingHall,
    specsTag: 'YIZUMI 200T & 160T · GOLD COIN 100T · MULTI-CAVITY MOULDS',
    verticalCaption: 'INJECTION MOLDING & TOOLING FOOTAGE',
    primaryCtaLabel: 'Request a quote',
    secondaryCtaLabel: 'Explore capabilities',
    secondaryCapabilityId: 'plastic-rubber-moulds',
  },
];

const AUTO_SLIDE_DURATION_MS = 7000;

interface VideoHeroSliderProps {
  onRequestQuote: () => void;
  onExploreCapabilities: (capabilityId?: string) => void;
}

export const VideoHeroSlider: React.FC<VideoHeroSliderProps> = ({
  onRequestQuote,
  onExploreCapabilities,
}) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [progress, setProgress] = useState<number>(0);
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const sliderSectionRef = useRef<HTMLElement | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const dragStartXRef = useRef<number | null>(null);
  const dragCurrentXRef = useRef<number | null>(null);
  const isPointerDownRef = useRef<boolean>(false);
  const rafRef = useRef<number | null>(null);
  const slideStartTimeRef = useRef<number>(performance.now());

  const totalSlides = HERO_VIDEO_SLIDES.length;

  const goToSlide = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      setActiveIndex(normalized);
      setProgress(0);
      slideStartTimeRef.current = performance.now();
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => {
    goToSlide(activeIndex + 1);
  }, [activeIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(activeIndex - 1);
  }, [activeIndex, goToSlide]);

  // Synchronize HTML5 video playback for active slide
  useEffect(() => {
    videoRefs.current.forEach((videoEl, idx) => {
      if (!videoEl) return;
      if (idx === activeIndex && isPlaying) {
        const playPromise = videoEl.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay blocked or network still buffering; poster stays visible
          });
        }
      } else {
        videoEl.pause();
      }
    });
  }, [activeIndex, isPlaying]);

  // Auto-slide progress loop (pauses while user is dragging or when paused)
  useEffect(() => {
    if (!isPlaying || isDragging) {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    slideStartTimeRef.current =
      performance.now() - (progress / 100) * AUTO_SLIDE_DURATION_MS;

    const tick = (now: number) => {
      const elapsed = now - slideStartTimeRef.current;
      const pct = Math.min(100, (elapsed / AUTO_SLIDE_DURATION_MS) * 100);
      setProgress(pct);

      if (elapsed >= AUTO_SLIDE_DURATION_MS) {
        goToSlide(activeIndex + 1);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [activeIndex, isPlaying, isDragging, goToSlide]);

  // Mouse Grab & Touch Swipe Handlers
  const handleDragStart = (clientX: number) => {
    isPointerDownRef.current = true;
    dragStartXRef.current = clientX;
    dragCurrentXRef.current = clientX;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isPointerDownRef.current || dragStartXRef.current === null) return;
    dragCurrentXRef.current = clientX;
    const deltaX = clientX - dragStartXRef.current;
    // Clamp visual drag resistance
    const clampedDelta = Math.max(-240, Math.min(240, deltaX));
    setDragOffsetPx(clampedDelta);
  };

  const handleDragEnd = () => {
    if (!isPointerDownRef.current || dragStartXRef.current === null) return;
    const endX = dragCurrentXRef.current ?? dragStartXRef.current;
    const deltaX = endX - dragStartXRef.current;
    const SWIPE_THRESHOLD = 55;

    isPointerDownRef.current = false;
    dragStartXRef.current = null;
    dragCurrentXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);

    if (deltaX <= -SWIPE_THRESHOLD) {
      nextSlide();
    } else if (deltaX >= SWIPE_THRESHOLD) {
      prevSlide();
    }
  };

  // Ignore drag start when clicking interactive buttons
  const shouldIgnoreDrag = (target: EventTarget | null): boolean => {
    if (!(target instanceof HTMLElement)) return false;
    return Boolean(target.closest('button, a'));
  };

  const currentSlide = HERO_VIDEO_SLIDES[activeIndex];

  return (
    <section
      ref={sliderSectionRef}
      aria-label="Precision Manufacturing Video Showcase"
      onMouseDown={(e) => {
        if (shouldIgnoreDrag(e.target)) return;
        handleDragStart(e.clientX);
      }}
      onMouseMove={(e) => {
        if (!isPointerDownRef.current) return;
        handleDragMove(e.clientX);
      }}
      onMouseUp={handleDragEnd}
      onMouseLeave={() => {
        if (isPointerDownRef.current) handleDragEnd();
      }}
      onTouchStart={(e) => {
        if (shouldIgnoreDrag(e.target)) return;
        if (e.touches.length === 1) {
          handleDragStart(e.touches[0].clientX);
        }
      }}
      onTouchMove={(e) => {
        if (!isPointerDownRef.current || e.touches.length !== 1) return;
        handleDragMove(e.touches[0].clientX);
      }}
      onTouchEnd={handleDragEnd}
      onTouchCancel={handleDragEnd}
      className={`relative w-full min-h-[540px] sm:min-h-[640px] lg:h-[calc(100vh-68px)] lg:max-h-[860px] bg-slate-950 overflow-hidden select-none ${
        isDragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
    >
      {/* VIDEO SLIDES TRACK — CLEAR, UNOBSTRUCTED FULL-VIEWPORT VIDEO */}
      <div
        className={`absolute inset-0 w-full h-full ${
          isDragging ? '' : 'transition-transform duration-500 ease-out'
        }`}
        style={{
          transform: `translate3d(${dragOffsetPx * 0.35}px, 0, 0)`,
        }}
      >
        {HERO_VIDEO_SLIDES.map((slide, index) => {
          const isCurrent = index === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 w-full h-full transition-opacity duration-700 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              <video
                ref={(el) => {
                  videoRefs.current[index] = el;
                }}
                poster={slide.posterUrl}
                muted
                loop
                playsInline
                autoPlay={isCurrent}
                preload={isCurrent ? 'auto' : 'metadata'}
                className="w-full h-full object-cover object-center scale-[1.01]"
              >
                <source src={slide.videoUrl} type="video/webm" />
                <source src={slide.fallbackVideoUrl} type="video/webm" />
              </video>

              {/* Localized Bottom-Left Readability Vignette ONLY — Keeps Center & Right 75% of Video 100% Clear & Unhidden */}
              <div
                className="
                  absolute inset-0 pointer-events-none
                  bg-[linear-gradient(to_top,rgba(4,9,17,0.88)_0%,rgba(4,9,17,0.45)_42%,rgba(4,9,17,0.08)_75%,transparent_100%)]
                  sm:bg-[radial-gradient(circle_at_16%_82%,rgba(4,9,17,0.84)_0%,rgba(4,9,17,0.42)_38%,rgba(4,9,17,0.06)_72%,transparent_100%)]
                "
              />
            </div>
          );
        })}
      </div>

      {/* RIGHT VERTICAL CAPTION (MATCHING REFERENCE DESIGN, DOES NOT BLOCK VIDEO) */}
      <div
        aria-hidden="true"
        className="hidden md:flex items-center justify-center absolute right-6 lg:right-8 top-1/2 -translate-y-1/2 z-20 pointer-events-none"
      >
        <span
          className="text-[10px] font-mono tracking-[0.26em] text-white/75 uppercase drop-shadow-xs"
          style={{ writingMode: 'vertical-rl' }}
        >
          {currentSlide.verticalCaption}
        </span>
      </div>

      {/* FOREGROUND CONTENT OVERLAY — ANCHORED TO BOTTOM-LEFT SO VIDEO REMAINS FULLY VISIBLE */}
      <div className="relative z-20 max-w-[1360px] mx-auto h-full min-h-[540px] sm:min-h-[640px] lg:min-h-full px-4 sm:px-6 lg:px-10 pt-10 pb-5 sm:py-12 lg:pb-14 flex flex-col justify-end">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-6 lg:gap-10">
          {/* Bottom-Left Compact Copy & Action Block */}
          <div className="max-w-xl space-y-2 sm:space-y-4">
            {/* Location & Year Kicker */}
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-bold tracking-[0.16em] text-white/95 uppercase drop-shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#E85D2A] shrink-0 animate-pulse" />
              <span>{currentSlide.badge}</span>
            </div>

            {/* Single H1 on the Home Page (SEO Compliant: Exactly 1 H1 per page) */}
            <h1 className="text-2xl sm:text-5xl lg:text-[3.85rem] font-display font-extrabold tracking-tight text-white leading-[1.06] drop-shadow-md">
              <span className="block">{currentSlide.titleLine1}</span>
              <span className="block text-sky-300">{currentSlide.titleLine2}</span>
            </h1>

            {/* Concise Subtitle + Active Slide Spec Line (Desktop/Tablet) */}
            <div className="hidden sm:block space-y-1.5">
              <p className="text-xs sm:text-base text-slate-100/95 font-medium leading-relaxed max-w-lg drop-shadow-xs">
                {currentSlide.subtitle}
              </p>
              <div className="text-[10px] sm:text-xs font-mono text-sky-300/95 tracking-wide">
                {currentSlide.specsTag}
              </div>
            </div>

            {/* Action Buttons (Compact Row on Mobile) */}
            <div className="pt-1 flex flex-row items-center gap-2 sm:gap-3.5">
              <button
                type="button"
                onClick={onRequestQuote}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-bold text-white bg-[#E85D2A] hover:bg-[#d1491b] rounded-lg transition-all shadow-lg cursor-pointer"
              >
                <span>{currentSlide.primaryCtaLabel}</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() =>
                  onExploreCapabilities(currentSlide.secondaryCapabilityId)
                }
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3.5 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-semibold text-white bg-slate-950/35 hover:bg-white/15 backdrop-blur-xs border border-white/65 hover:border-white rounded-lg transition-all cursor-pointer"
              >
                <span className="truncate">{currentSlide.secondaryCtaLabel}</span>
              </button>
            </div>
          </div>

          {/* Bottom-Right Slide Number Indicators, Progress Bar, Arrow Controls & Play/Pause Button (Padded so right FABs never overlap) */}
          <div className="flex flex-wrap items-center justify-between sm:justify-start lg:justify-end gap-3 sm:gap-4 pr-0 sm:pr-16 lg:pr-16 pt-1 sm:pt-2">
            {/* Slide Numbers + Auto-Slide Progress Track */}
            <div className="flex items-center gap-2.5 sm:gap-3 bg-slate-950/45 backdrop-blur-xs px-3.5 py-2 rounded-full border border-white/15">
              {HERO_VIDEO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <React.Fragment key={slide.id}>
                    <button
                      type="button"
                      onClick={() => goToSlide(idx)}
                      aria-label={`Go to video slide ${slide.slideNum}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={`text-xs font-mono font-bold transition-colors cursor-pointer ${
                        isActive
                          ? 'text-white'
                          : 'text-white/50 hover:text-white/85'
                      }`}
                    >
                      {slide.slideNum}
                    </button>
                    {isActive && (
                      <div
                        className="w-10 sm:w-14 h-1 bg-white/25 rounded-full overflow-hidden"
                        aria-hidden="true"
                      >
                        <div
                          className="h-full bg-[#E85D2A] transition-none rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Prev / Next & Play / Pause Controls (Desktop/Tablet) */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous video slide"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950/45 hover:bg-white/20 backdrop-blur-xs border border-white/30 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next video slide"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950/45 hover:bg-white/20 backdrop-blur-xs border border-white/30 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? 'Pause video slider' : 'Play video slider'}
                title={isPlaying ? 'Pause auto-slide & video' : 'Play auto-slide & video'}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-950/45 hover:bg-white/20 backdrop-blur-xs border border-white/35 text-white inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
