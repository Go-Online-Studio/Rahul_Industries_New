import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Download,
  FileCheck2,
  Layers,
} from 'lucide-react';
import {
  CORE_CAPABILITIES,
  COMPANY_INFO,
} from '../data/rahulData';
import { AnimatedHeadline } from './AnimatedHeadline';

interface CapabilitiesPageProps {
  initialCapabilityId?: string | null;
  onSelectServiceForRfq: (serviceTitle: string) => void;
}

export const CapabilitiesPage: React.FC<CapabilitiesPageProps> = ({
  initialCapabilityId,
  onSelectServiceForRfq,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>('all');

  useEffect(() => {
    if (initialCapabilityId) {
      const targetEl = document.getElementById(`cap-detail-${initialCapabilityId}`);
      if (targetEl) {
        setTimeout(() => {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [initialCapabilityId]);

  const displayedCapabilities =
    selectedFilter === 'all'
      ? CORE_CAPABILITIES
      : CORE_CAPABILITIES.filter((c) => c.id === selectedFilter);

  return (
    <div className="bg-[#F2F6FA] dark:bg-[#0B0F17] min-h-screen transition-colors">
      {/* Page Hero Banner */}
      <section className="pt-8 sm:pt-12 pb-10 sm:pb-14 bg-white dark:bg-[#0E1420] bg-cad-grid border-b border-slate-200/90 dark:border-slate-800">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Semantic Breadcrumb Navigation */}
          <nav aria-label="Breadcrumb" className="mb-4 text-xs font-mono text-slate-500 dark:text-slate-400">
            <ol className="flex flex-wrap items-center gap-1.5">
              <li>
                <a href="/" className="hover:text-[#0B7BC1] dark:hover:text-[#38BDF8] transition-colors">
                  Home
                </a>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-[#0B7BC1] dark:text-[#38BDF8] font-semibold">
                Capabilities
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                DEDICATED CAPABILITIES &amp; SUB-CATEGORY VISUAL CATALOG · EST. 1995 · MAKARPURA GIDC, VADODARA
              </div>
              <AnimatedHeadline
                as="h1"
                triggerOnScroll={false}
                text="All Kinds of Engineering, Moulds, Dies, Jigs, VMC & Wire Cut Job Works"
                highlightWords={['Engineering,', 'Moulds,', 'Dies,', 'VMC', 'Wire', 'Cut']}
                highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
                className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              />
              <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Complete technical breakdown of Rahul Industries&rsquo; 6 manufacturing divisions and 20+ specialized component sub-categories—preserving every specification, work-envelope dimension, and production sample from our official Makarpura GIDC, Vadodara company profiles.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 shrink-0">
              <a
                href={COMPANY_INFO.brochurePptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#0B7BC1] hover:bg-[#0966a3] text-white transition-colors shadow-sm"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Presentation Brochure (PDF)</span>
              </a>
              <a
                href={COMPANY_INFO.brochureDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 transition-colors"
              >
                <FileCheck2 className="w-4 h-4 text-[#E85D2A] shrink-0" />
                <span>2025 Profile Document (PDF)</span>
              </a>
            </div>
          </div>

          {/* Verbatim PDF Products & Services Charter Strip */}
          <div className="mt-6 sm:mt-8 p-4 sm:p-5 rounded-2xl bg-[#F2F6FA] dark:bg-[#111827] border border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            <div>
              <div className="font-mono text-xs font-bold text-[#0B7BC1] dark:text-[#38BDF8] mb-1">
                OFFICIAL CHARTER · ONE-STOP SOLUTION
              </div>
              <p className="leading-relaxed">
                &ldquo;At Rahul Industries we take pride in the variety of products and services we have to offer. We virtually produce and provide service for every product that is required for an Engineering business to function.&rdquo;
              </p>
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-[#E85D2A] mb-1">
                5-YEAR DIVERSIFICATION &amp; GROWTH
              </div>
              <p className="leading-relaxed">
                &ldquo;In the last 5 years the world has seen many changes in business and technology; the need of the hour was understood by the pioneers of the business and we diversified in a unique fashion—making moulds, dies, tools, and a wide variety of engineering products.&rdquo;
              </p>
            </div>
            <div>
              <div className="font-mono text-xs font-bold text-[#0B7BC1] dark:text-[#38BDF8] mb-1">
                CRITICAL SECTOR DEPLOYMENT
              </div>
              <p className="leading-relaxed">
                &ldquo;Our products include a variety of jigs and fixtures required in industries, highly precise components used in the space research centers, and heavy components used in auto and rail industries.&rdquo;
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Sticky Interactive Division Filter Bar (Horizontal Scroller with Fade on Mobile) */}
      <div className="sticky top-13 lg:top-16 z-30 bg-white/95 dark:bg-[#0E1420]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-2.5 relative">
          <div className="flex overflow-x-auto no-scrollbar flex-nowrap items-center gap-2 pr-10 pb-0.5 lg:flex-wrap lg:overflow-visible lg:pr-0 lg:pb-0">
            <button
              type="button"
              onClick={() => {
                setSelectedFilter('all');
                const el = document.getElementById('capabilities-content-top');
                if (el) {
                  const top = el.getBoundingClientRect().top + window.scrollY - 120;
                  window.scrollTo({ top, behavior: 'smooth' });
                }
              }}
              className={`shrink-0 whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all cursor-pointer ${
                selectedFilter === 'all'
                  ? 'bg-[#0B7BC1] text-white shadow-sm'
                  : 'bg-[#F2F6FA] dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1]'
              }`}
            >
              All 6 Divisions &amp; 20 Sub-Categories
            </button>
            {CORE_CAPABILITIES.map((cap) => (
              <button
                key={cap.id}
                type="button"
                onClick={() => {
                  setSelectedFilter(cap.id);
                  const el = document.getElementById('capabilities-content-top');
                  if (el) {
                    const top = el.getBoundingClientRect().top + window.scrollY - 120;
                    window.scrollTo({ top, behavior: 'smooth' });
                  }
                }}
                className={`shrink-0 whitespace-nowrap px-3 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer text-left ${
                  selectedFilter === cap.id
                    ? 'bg-[#0B7BC1] text-white font-semibold shadow-sm'
                    : 'bg-[#F2F6FA] dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1]'
                }`}
              >
                {cap.index}. {cap.shortTitle}
              </button>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-4 sm:right-6 w-10 bg-gradient-to-l from-white dark:from-[#0E1420] to-transparent lg:hidden"
          />
        </div>
      </div>

      {/* Detailed Division Sections + Visual Sub-Category Grids */}
      <div
        id="capabilities-content-top"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12 sm:space-y-16"
      >
        {displayedCapabilities.map((cap) => {
          const isSky = cap.accentColor === 'sky';
          const accentHex = isSky ? '#0B7BC1' : '#E85D2A';

          return (
            <article
              key={cap.id}
              id={`cap-detail-${cap.id}`}
              className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-md overflow-hidden"
            >
              {/* Top Main Overview Block */}
              <div className="p-4 sm:p-8 lg:p-10 border-b border-slate-200/90 dark:border-slate-800">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-4 order-2 lg:order-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                      <span
                        style={{ color: accentHex }}
                        className="font-bold"
                      >
                        DIVISION {cap.index}
                      </span>
                      <span aria-hidden="true" className="text-slate-400">·</span>
                      <span className="text-slate-500 dark:text-slate-400">{cap.kicker}</span>
                    </div>

                    <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                      {cap.index}. {cap.title}
                    </h2>

                    <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 font-medium leading-relaxed">
                      {cap.plainDescription}
                    </p>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {cap.technicalSummary}
                    </p>

                    {/* 4 Technical Specs Table Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {cap.specs.map((spec) => (
                        <div
                          key={spec.label}
                          className="p-3.5 rounded-xl bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800"
                        >
                          <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                            {spec.label}
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-bold text-slate-900 dark:text-white mt-0.5 tabular-nums">
                            {spec.value}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Key Deliverables Checklist */}
                    <div className="pt-2">
                      <div className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 mb-2">
                        VERIFIED PRODUCTION DELIVERABLES:
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {cap.deliverables.map((item) => (
                          <div
                            key={item}
                            className="flex items-center gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                          >
                            <CheckCircle2
                              className="w-4 h-4 shrink-0"
                              style={{ color: accentHex }}
                            />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right 5 Columns: Primary & Secondary Showcase Photos + Direct RFQ Button */}
                  <div className="lg:col-span-5 space-y-4 order-1 lg:order-2">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 relative">
                      <img
                        src={cap.primaryImage}
                        alt={cap.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-mono text-white">
                        <span>OFFICIAL BROCHURE SAMPLE</span>
                        <span className="text-sky-300 font-semibold">MAKARPURA GIDC</span>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                          READY FOR DFM &amp; QUOTATION
                        </div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white">
                          Send STEP / DWG / PDF Drawing
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectServiceForRfq(cap.title)}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-[#E85D2A] hover:bg-[#d1491b] transition-colors cursor-pointer shadow-sm"
                      >
                        <span>Quote Division {cap.index}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Visual Sub-Categories Grid (Every Sub-Category Has Its Own Image!) */}
              <div className="p-4 sm:p-8 lg:p-10 bg-[#F8FAFC] dark:bg-[#0E1420]/70">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-6">
                  <div className="flex items-start sm:items-center gap-2">
                    <Layers className="w-4 h-4 text-[#0B7BC1] dark:text-[#38BDF8] shrink-0 mt-0.5 sm:mt-0" />
                    <h3 className="text-xs sm:text-base font-mono font-bold text-slate-900 dark:text-white">
                      VISUAL SUB-CATEGORIES &amp; COMPONENT EXAMPLES ({cap.subCategories.length} SPECIALTIES)
                    </h3>
                  </div>
                  <span className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400">
                    ACTUAL COMPONENTS &amp; MACHINES FROM RAHUL INDUSTRIES
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 ${
                    cap.subCategories.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                  } gap-5`}
                >
                  {cap.subCategories.map((sub) => (
                    <div
                      key={sub.title}
                      className="rounded-xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      <div>
                        <div className="aspect-[4/3] w-full overflow-hidden bg-slate-900 relative border-b border-slate-200 dark:border-slate-800">
                          <img
                            src={sub.image}
                            alt={sub.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                          <span className="absolute bottom-2.5 left-3 text-[11px] font-mono font-semibold text-sky-300">
                            {sub.specTag}
                          </span>
                        </div>

                        <div className="p-4 space-y-1.5">
                          <div className="text-[11px] font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                            {sub.subtitle}
                          </div>
                          <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                            {sub.title}
                          </h4>
                          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                            {sub.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-4 py-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                        <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                          Custom Job Work / Tooling
                        </span>
                        <button
                          type="button"
                          onClick={() => onSelectServiceForRfq(`${cap.shortTitle} — ${sub.title}`)}
                          className="text-xs font-semibold text-[#E85D2A] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Inquire</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
