import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { PROCESS_STAGES } from '../data/rahulData';
import { AnimatedHeadline } from './AnimatedHeadline';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface BlueprintProcessSectionProps {
  onNavigateToContact?: () => void;
}

export const BlueprintProcessSection: React.FC<BlueprintProcessSectionProps> = ({
  onNavigateToContact,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cadCardRef = useRef<HTMLDivElement | null>(null);
  const cadContourPathRef = useRef<SVGPathElement | null>(null);
  const timelinePathRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cadCard = cadCardRef.current;
    const cadContour = cadContourPathRef.current;
    const timelinePath = timelinePathRef.current;
    if (!section) return;

    const triggerEl = cadCard || section;

    const ctx = gsap.context(() => {
      if (cadContour) {
        const contourLength = cadContour.getTotalLength();
        gsap.set(cadContour, {
          strokeDasharray: contourLength,
          strokeDashoffset: contourLength,
        });

        gsap.to(cadContour, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 90%',
            end: 'top 125px',
            scrub: 0.35,
          },
        });
      }

      if (timelinePath) {
        const tlLength = timelinePath.getTotalLength();
        gsap.set(timelinePath, {
          strokeDasharray: tlLength,
          strokeDashoffset: tlLength,
        });

        gsap.to(timelinePath, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top 90%',
            end: 'top 125px',
            scrub: 0.35,
          },
        });
      }

      const cards = gsap.utils.toArray<HTMLElement>('.process-stage-card', section);
      cards.forEach((card, index) => {
        gsap.fromTo(
          card,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            delay: index * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 88%',
            },
          }
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-14 sm:py-20 lg:py-24 bg-[#F2F6FA] dark:bg-[#0E1420] bg-cad-grid border-t border-slate-200/90 dark:border-slate-800/80 overflow-hidden transition-colors"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Split Header + Live Scrubbed CAD Wire-EDM Schematic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#E85D2A]">
              02. CONCEPT-TO-PRODUCTION LIFECYCLE
            </div>
            <AnimatedHeadline
              as="h2"
              text="From Raw CAD Blueprint to VMM-CMM Certified Production"
              highlightWords={['CAD', 'Blueprint', 'VMM-CMM', 'Certified']}
              highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
              className="text-xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 dark:text-white"
            />
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Every project follows a closed-loop Makarpura GIDC tool-room protocol. Because we own the full chain—4 VMC centers, 5-unit CNC Wire Cut, 3-unit Spark EDM, 100T–200T Injection Molding trials, and VMM-CMM optical inspection—your tooling never stalls in third-party transit.
            </p>
          </div>

          {/* Interactive Scroll-Scrubbed CAD Blueprint Vector Card */}
          <div
            ref={cadCardRef}
            className="lg:col-span-5 bg-white dark:bg-[#0B0F17]/95 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 sm:p-5 shadow-md"
          >
            <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400 mb-3 pb-2 border-b border-slate-200 dark:border-slate-800">
              <span>CAD WIRE-EDM TOOLPATH SCHEMATIC</span>
              <span className="text-[#0B7BC1] dark:text-[#38BDF8] font-semibold">
                SCALE 1:1 · TOL ±0.005mm
              </span>
            </div>
            <svg
              viewBox="0 0 420 140"
              className="w-full h-28 sm:h-32 overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              role="img"
              aria-label="CAD Wire-EDM Toolpath Schematic showing 400x300x200mm die block contour"
            >
              <line x1="10" y1="70" x2="410" y2="70" stroke="#94A3B8" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1" />
              <line x1="210" y1="10" x2="210" y2="130" stroke="#94A3B8" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1" />
              <circle cx="110" cy="70" r="44" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1" />
              <circle cx="310" cy="70" r="44" stroke="#94A3B8" strokeOpacity="0.35" strokeWidth="1" />

              <path
                d="M 40 35 L 175 35 L 195 52 L 225 52 L 245 35 L 380 35 L 380 105 L 245 105 L 225 88 L 195 88 L 175 105 L 40 105 Z"
                stroke="#94A3B8"
                strokeOpacity="0.4"
                strokeWidth="1.5"
              />

              <path
                ref={cadContourPathRef}
                d="M 40 35 L 175 35 L 195 52 L 225 52 L 245 35 L 380 35 L 380 105 L 245 105 L 225 88 L 195 88 L 175 105 L 40 105 Z M 110 42 A 28 28 0 1 1 109.9 42 M 310 42 A 28 28 0 1 1 309.9 42"
                stroke="#0B7BC1"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              <text x="45" y="24" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono">
                DIE BLOCK: 400 × 300 × 200 mm
              </text>
              <text x="235" y="126" fill="#E85D2A" fontSize="9.5" fontFamily="JetBrains Mono" fontWeight="600">
                VMM-CMM VERIFIED DATUM A-B
              </text>
            </svg>
          </div>
        </div>

        {/* Scroll-Scrubbed Progress Bar */}
        <div className="mb-8">
          <svg
            viewBox="0 0 1200 10"
            className="w-full h-2.5 rounded-full overflow-hidden"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d="M 0 5 L 1200 5" stroke="#CBD5E1" strokeOpacity="0.5" strokeWidth="6" />
            <path
              ref={timelinePathRef}
              d="M 0 5 L 1200 5"
              stroke="#0B7BC1"
              strokeWidth="6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Spacious 3-Column Bento Grid for the 5 Lifecycle Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {PROCESS_STAGES.map((stage, idx) => (
            <div
              key={stage.step}
              className="process-stage-card bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-[#0B7BC1] dark:hover:border-[#38BDF8] rounded-2xl p-4 sm:p-6 shadow-sm hover:shadow-md flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-5">
                  <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#0B7BC1]/10 dark:bg-slate-900 border border-[#0B7BC1]/30 dark:border-slate-700 flex items-center justify-center font-mono text-sm sm:text-base font-bold text-[#0B7BC1] dark:text-[#38BDF8] shrink-0">
                    {stage.step}
                  </span>
                  <div className="text-right">
                    <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                      STAGE 0{idx + 1} OF 05
                    </div>
                    <div className="text-[11px] sm:text-xs font-mono font-semibold text-[#E85D2A]">
                      IN-HOUSE GIDC PROTOCOL
                    </div>
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
                  {stage.title}
                </h3>

                <div className="text-xs font-mono font-medium text-[#0B7BC1] dark:text-[#38BDF8] mb-2.5 sm:mb-3">
                  {stage.subtitle}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {stage.description}
                </p>
              </div>

              {/* Clean Stacked Benchmark Footer */}
              <div className="mt-5 sm:mt-6 pt-3.5 sm:pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-mono tracking-wider text-slate-500 dark:text-slate-400">
                    STAGE BENCHMARK
                  </div>
                  <div className="text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5">
                    {stage.metric}
                  </div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-[#0B7BC1] dark:text-[#38BDF8] shrink-0" />
              </div>
            </div>
          ))}

          {/* 6th Card: Turnkey Single-Roof Guarantee Callout */}
          <div className="process-stage-card rounded-2xl p-5 sm:p-6 bg-gradient-to-br from-[#0B7BC1] to-[#085a8f] text-white shadow-lg flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs font-mono tracking-wider text-sky-200">
                ZERO SUBCONTRACTING DELAY
              </div>
              <h3 className="text-lg sm:text-xl font-bold leading-snug">
                Right Product, at the Right Price, in Your Time Frame
              </h3>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed">
                &ldquo;Because everyone at Rahul Industries understands that the world doesn’t stop and you don’t have time.&rdquo; Upload your STEP, IGES, DWG, or PDF blueprint for a direct partner review.
              </p>
            </div>

            <div className="pt-5 mt-5 border-t border-white/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs font-mono text-sky-100">
                4 PARTNERS · DIRECT ACCESS
              </div>
              {onNavigateToContact && (
                <button
                  type="button"
                  onClick={onNavigateToContact}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#E85D2A] hover:bg-[#d1491b] text-white transition-colors cursor-pointer shadow-md"
                >
                  <span>Start RFQ Now</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
