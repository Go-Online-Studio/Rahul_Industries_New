import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { CORE_CAPABILITIES, CapabilityItem } from '../data/rahulData';
import { AnimatedHeadline } from './AnimatedHeadline';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface PinnedCapabilitiesSectionProps {
  onExploreCapabilityPage: (capabilityId: string) => void;
  onSelectServiceForRfq: (serviceTitle: string) => void;
}

export const PinnedCapabilitiesSection: React.FC<PinnedCapabilitiesSectionProps> = ({
  onExploreCapabilityPage,
  onSelectServiceForRfq,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pinStageRef = useRef<HTMLDivElement | null>(null);
  const cardsContainerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const pinStage = pinStageRef.current;
    const cardsContainer = cardsContainerRef.current;
    if (!section || !pinStage || !cardsContainer) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.capability-stack-card', cardsContainer);
      if (cards.length <= 1) return;

      // Card 0 starts visible; off-screen cards 1..5 start hidden below the clipped stage
      gsap.set(cards[0], { yPercent: 0, scale: 1, autoAlpha: 1 });
      cards.slice(1).forEach((card) => {
        gsap.set(card, { yPercent: 115, scale: 0.98, autoAlpha: 0 });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pinStage,
          start: () => (window.innerWidth < 1024 ? 'top 64px' : 'top top'),
          end: () => `+=${cards.length * 520}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              cards.length - 1,
              Math.max(0, Math.round(self.progress * (cards.length - 1)))
            );
            setActiveIndex(idx);
          },
        },
      });

      scrollTriggerRef.current = tl.scrollTrigger || null;

      cards.forEach((card, i) => {
        if (i === 0) return;

        // Reveal and slide incoming card into view
        tl.to(
          card,
          {
            yPercent: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1,
            ease: 'power2.inOut',
          },
          i - 1
        );

        // Recede previous cards in the stack
        for (let prev = 0; prev < i; prev++) {
          const depthOffset = i - prev;
          tl.to(
            cards[prev],
            {
              scale: Math.max(0.92, 1 - depthOffset * 0.025),
              y: -depthOffset * 10,
              autoAlpha: depthOffset > 2 ? 0 : Math.max(0.25, 1 - depthOffset * 0.3),
              duration: 1,
              ease: 'power2.inOut',
            },
            i - 1
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleJumpToCard = (index: number) => {
    setActiveIndex(index);
    setMobileMenuOpen(false);
    const st = scrollTriggerRef.current;
    if (st) {
      const targetProgress = index / (CORE_CAPABILITIES.length - 1);
      const targetScroll = st.start + (st.end - st.start) * targetProgress;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="relative bg-[#EAF1F8] dark:bg-[#0B0F17] border-t border-slate-200/90 dark:border-slate-800/80 transition-colors"
    >
      {/* Mobile-only unpinned main title (scrolls away normally) */}
      <div className="lg:hidden max-w-[1360px] mx-auto px-3 pt-6 pb-2">
        <div className="text-[11px] font-mono font-semibold tracking-wider text-[#0B7BC1] dark:text-[#38BDF8] mb-1">
          01. CORE CAPABILITIES &amp; TURNKEY TOOLING
        </div>
        <AnimatedHeadline
          as="h2"
          text="Six Integrated Engineering Divisions Under One Roof"
          highlightWords={['Six', 'Integrated', 'One', 'Roof']}
          highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
          className="text-lg font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
        />
      </div>

      <div
        ref={pinStageRef}
        className="max-w-[1360px] mx-auto px-3 lg:px-10 py-2 lg:py-10 lg:min-h-screen flex flex-col justify-center"
      >
        {/* Desktop Section Header + Interactive Sequence Stepper */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-4 mb-2 lg:mb-6">
          <div className="hidden lg:block">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#0B7BC1] dark:text-[#38BDF8] mb-1.5">
              01. CORE CAPABILITIES &amp; TURNKEY TOOLING
            </div>
            <AnimatedHeadline
              as="h2"
              text="Six Integrated Engineering Divisions Under One Roof"
              highlightWords={['Six', 'Integrated', 'One', 'Roof']}
              highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
              className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight"
            />
          </div>

          {/* Mobile Compact Active Division Bar + Dropdown Popup */}
          <div className="lg:hidden relative">
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xs">
              <span className="text-[11px] font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8] truncate">
                {CORE_CAPABILITIES[activeIndex].index}. {CORE_CAPABILITIES[activeIndex].shortTitle}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="shrink-0 px-2 py-1 text-[10px] font-mono font-semibold rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer"
              >
                {mobileMenuOpen ? 'Close ▴' : 'All 6 ▾'}
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="absolute left-0 right-0 top-full mt-1 z-50 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl grid grid-cols-1 gap-1">
                {CORE_CAPABILITIES.map((cap, i) => {
                  const isActive = activeIndex === i;
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => handleJumpToCard(i)}
                      className={`px-2.5 py-1.5 text-[11px] font-mono rounded-lg transition-all cursor-pointer text-left ${
                        isActive
                          ? 'bg-[#0B7BC1] text-white font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {cap.index}. {cap.shortTitle}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Desktop Interactive Service Stepper Controls */}
          <div className="hidden lg:flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xs">
            {CORE_CAPABILITIES.map((cap, i) => {
              const isActive = activeIndex === i;
              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => handleJumpToCard(i)}
                  className={`px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-mono rounded-lg transition-all cursor-pointer text-left ${
                    isActive
                      ? 'bg-[#0B7BC1] text-white font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {cap.index}. {cap.shortTitle}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clipped Pinned Stack Viewport (2 sizes: mobile/landscape-aware dvh vs desktop) */}
        <div
          ref={cardsContainerRef}
          className="block relative w-full h-[min(520px,calc(100dvh-140px))] min-h-[290px] lg:h-[400px] overflow-hidden rounded-2xl pt-2 lg:pt-3"
        >
          {CORE_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.id}
              style={{ zIndex: idx + 10 }}
              className="capability-stack-card absolute inset-x-0 bottom-0 top-2 lg:top-3 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-700/80 shadow-xl overflow-hidden p-3 lg:p-8 will-change-transform"
            >
              <CompactCapabilityCardInner
                capability={cap}
                totalCount={CORE_CAPABILITIES.length}
                onExploreCapabilityPage={onExploreCapabilityPage}
                onSelectServiceForRfq={onSelectServiceForRfq}
              />
            </div>
          ))}
        </div>

        {/* Bottom Progress & Dedicated Page Link */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-5 pt-3.5 border-t border-slate-200/90 dark:border-slate-800/80 text-xs font-mono text-slate-600 dark:text-slate-400">
          <div className="flex items-start sm:items-center gap-2">
            <Layers className="w-4 h-4 text-[#0B7BC1] dark:text-[#38BDF8] shrink-0 mt-0.5 sm:mt-0" />
            <span>
              SHOWING DIVISION 0{activeIndex + 1} OF 0{CORE_CAPABILITIES.length} · SCROLL OR CLICK TABS ABOVE
            </span>
          </div>
          <button
            type="button"
            onClick={() => onExploreCapabilityPage(CORE_CAPABILITIES[activeIndex].id)}
            className="text-[#E85D2A] hover:underline font-semibold inline-flex items-center gap-1 cursor-pointer text-left"
          >
            <span>Open Complete Capabilities &amp; Visual Sub-Categories Page</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};

interface CompactCapabilityCardInnerProps {
  capability: CapabilityItem;
  totalCount: number;
  onExploreCapabilityPage: (capabilityId: string) => void;
  onSelectServiceForRfq: (serviceTitle: string) => void;
}

const CompactCapabilityCardInner: React.FC<CompactCapabilityCardInnerProps> = ({
  capability,
  totalCount,
  onExploreCapabilityPage,
  onSelectServiceForRfq,
}) => {
  const isSky = capability.accentColor === 'sky';
  const badgeColor = isSky ? '#0B7BC1' : '#E85D2A';

  return (
    <div className="flex flex-col lg:grid lg:grid-cols-12 gap-2.5 lg:gap-7 h-full lg:items-stretch">
      {/* Left 7 Columns (Bottom on Mobile, Left on Desktop) */}
      <div className="lg:col-span-7 flex-1 min-h-0 flex flex-col justify-between order-2 lg:order-1">
        <div className="space-y-1 lg:space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5 text-[10px] lg:text-xs font-mono text-slate-500 dark:text-slate-400">
            <span style={{ color: badgeColor }} className="font-bold">
              DIVISION {capability.index} / 0{totalCount}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{capability.kicker}</span>
          </div>

          <h3 className="text-sm lg:text-2xl font-bold text-slate-900 dark:text-white tracking-tight leading-snug line-clamp-2 lg:line-clamp-none">
            {capability.index}. {capability.title}
          </h3>

          <p className="text-[11px] lg:text-sm text-slate-600 dark:text-slate-300 leading-snug lg:leading-relaxed line-clamp-2 lg:line-clamp-3">
            {capability.homeSummary}
          </p>
        </div>

        {/* Crisp 3-Column Spec Highlight Row */}
        <div className="grid grid-cols-3 gap-1.5 lg:gap-2.5 my-1.5 lg:my-3.5">
          {capability.specs.slice(0, 3).map((spec) => (
            <div
              key={spec.label}
              className="bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 rounded-lg lg:rounded-xl px-2 py-1.5 lg:px-3.5 lg:py-2.5"
            >
              <div className="text-[9px] lg:text-[11px] font-mono text-slate-500 dark:text-slate-400 truncate">
                {spec.label}
              </div>
              <div className="text-[10px] lg:text-xs font-mono font-bold text-slate-900 dark:text-white mt-0.5 line-clamp-1 lg:line-clamp-2 tabular-nums">
                {spec.value}
              </div>
            </div>
          ))}
        </div>

        {/* Unclipped Bottom Action Bar */}
        <div className="flex flex-row items-center justify-between gap-2 pt-2 lg:pt-3 border-t border-slate-200/80 dark:border-slate-800">
          <button
            type="button"
            onClick={() => onExploreCapabilityPage(capability.id)}
            className="flex-1 lg:flex-none inline-flex items-center justify-center gap-1.5 px-3 lg:px-4 py-2 lg:py-2.5 rounded-lg text-[11px] lg:text-xs font-semibold text-white bg-[#0B7BC1] hover:bg-[#0966a3] transition-colors cursor-pointer shadow-xs"
          >
            <span className="truncate">Explore {capability.subCategories.length} Sub-Categories</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => onSelectServiceForRfq(capability.title)}
            className="shrink-0 inline-flex items-center justify-center gap-1 px-3 lg:px-3.5 py-2 lg:py-2.5 rounded-lg text-[11px] lg:text-xs font-semibold text-[#E85D2A] bg-[#E85D2A]/10 hover:bg-[#E85D2A]/20 border border-[#E85D2A]/30 transition-colors cursor-pointer"
          >
            <span>Quote</span>
            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>

      {/* Right 5 Columns: Single Full-Size Uncluttered Production Photo (Top on Mobile, Right on Desktop) */}
      <div className="lg:col-span-5 relative aspect-[16/10] w-full shrink-0 lg:aspect-auto lg:h-full rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 group order-1 lg:order-2">
        <img
          src={capability.primaryImage}
          alt={`${capability.title} — Rahul Industries Makarpura GIDC Vadodara`}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />

        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs font-mono text-white">
          <span>MAKARPURA GIDC · IN-HOUSE</span>
          <span className="text-[#38BDF8] font-semibold">VMM-CMM QC</span>
        </div>
      </div>
    </div>
  );
};
