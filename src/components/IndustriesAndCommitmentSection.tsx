import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Award,
  Target,
} from 'lucide-react';
import {
  INDUSTRIES_SERVED,
  MAJOR_CLIENTS,
  COMMITMENT_PILLARS,
  COMPANY_INFO,
} from '../data/rahulData';
import { AnimatedHeadline } from './AnimatedHeadline';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface IndustriesAndCommitmentSectionProps {
  onRequestIndustryQuote: (sectorName: string) => void;
}

export const IndustriesAndCommitmentSection: React.FC<
  IndustriesAndCommitmentSectionProps
> = ({ onRequestIndustryQuote }) => {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(
    INDUSTRIES_SERVED[0].id
  );
  const [activeCommitmentIdx, setActiveCommitmentIdx] = useState<number>(0);

  const sectionRef = useRef<HTMLDivElement | null>(null);
  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  const activeIndustry =
    INDUSTRIES_SERVED.find((ind) => ind.id === selectedIndustryId) ||
    INDUSTRIES_SERVED[0];

  useEffect(() => {
    const panel = detailPanelRef.current;
    if (!panel) return;
    gsap.fromTo(
      panel,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }
    );
  }, [selectedIndustryId]);

  return (
    <div
      ref={sectionRef}
      className="bg-[#F2F6FA] dark:bg-[#0B0F17] min-h-screen transition-colors"
    >
      {/* PAGE HERO HEADER */}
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
                Industries &amp; Clients
              </li>
            </ol>
          </nav>

          <div className="max-w-3xl space-y-3">
            <div className="text-xs font-mono font-semibold tracking-wider text-[#0B7BC1] dark:text-[#38BDF8]">
              INDUSTRIES WE SERVE · 7 MAJOR OEM CLIENTS · 1995 HERITAGE &amp; COMMITMENT · MAKARPURA GIDC, VADODARA
            </div>
            <AnimatedHeadline
              as="h1"
              triggerOnScroll={false}
              text="Serving Automotive, Railways, Space Research Centers, Switchgear & Consumer Leaders"
              highlightWords={['Automotive,', 'Railways,', 'Space', 'Research', 'Switchgear']}
              highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
            />
            <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Explore our sector-by-sector component breakdown with real production photographs, our 7 major OEM accounts in the Vadodara–Halol industrial corridor, and our founding 1995 Makarpura GIDC company charter.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12 sm:space-y-16">
        {/* PART 1: INTERACTIVE INDUSTRY & VISUAL SUB-COMPONENT MATRIX */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-semibold text-[#E85D2A]">
                01. SECTOR-BY-SECTOR COMPONENT &amp; MATERIAL MAPPING
              </div>
              <h2 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Select an Industry to Inspect Visual Sub-Components &amp; Tooling
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              EVERY SUB-CATEGORY ILLUSTRATED WITH ACTUAL RAHUL INDUSTRIES PARTS
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 4 Columns: Sector Buttons (Sticky Horizontal Scroller with Fade on Mobile) */}
            <div className="lg:col-span-4 sticky top-13 z-30 bg-[#F2F6FA]/95 dark:bg-[#0B0F17]/95 backdrop-blur-md py-2 -mx-4 px-4 sm:-mx-6 sm:px-6 border-b border-slate-200/80 dark:border-slate-800/80 lg:static lg:bg-transparent lg:dark:bg-transparent lg:backdrop-blur-none lg:border-b-0 lg:p-0 lg:m-0 relative">
              <div className="flex overflow-x-auto no-scrollbar flex-nowrap gap-2 pr-10 lg:flex-col lg:overflow-visible lg:pr-0 lg:gap-2.5">
                {INDUSTRIES_SERVED.map((ind, idx) => {
                  const isSelected = ind.id === selectedIndustryId;
                  return (
                    <button
                      key={ind.id}
                      type="button"
                      onClick={() => {
                        setSelectedIndustryId(ind.id);
                        if (detailPanelRef.current) {
                          const offset = window.innerWidth < 1024 ? 125 : 85;
                          const top =
                            detailPanelRef.current.getBoundingClientRect().top +
                            window.scrollY -
                            offset;
                          window.scrollTo({ top, behavior: 'smooth' });
                        }
                      }}
                      className={`shrink-0 lg:w-full text-left px-3.5 py-2.5 lg:px-4 lg:py-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2.5 lg:gap-3 ${
                        isSelected
                          ? 'bg-[#0B7BC1] border-[#0B7BC1] text-white shadow-md'
                          : 'bg-white dark:bg-[#111827] border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#0B7BC1]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div
                          className={`text-[10px] lg:text-[11px] font-mono ${
                            isSelected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                          }`}
                        >
                          SECTOR 0{idx + 1}
                        </div>
                        <div className="text-xs lg:text-base font-bold leading-snug mt-0.5 whitespace-nowrap lg:whitespace-normal">
                          {ind.sector}
                        </div>
                      </div>
                      <span
                        className={`hidden lg:inline font-mono text-sm shrink-0 ${
                          isSelected ? 'text-white' : 'text-slate-400'
                        }`}
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F2F6FA] dark:from-[#0B0F17] to-transparent lg:hidden"
              />
            </div>

            {/* Right 8 Columns: Active Sector Visual Sub-Categories & Specs */}
            <div
              ref={detailPanelRef}
              className="lg:col-span-8 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 p-4 sm:p-8 shadow-sm flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-2">
                  <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                    REFERENCE ACCOUNTS: {activeIndustry.referenceClients}
                  </div>
                  <div className="text-xs font-mono text-[#E85D2A] font-semibold">
                    MATERIALS: {activeIndustry.typicalMaterials}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {activeIndustry.sector}
                </h3>

                <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  {activeIndustry.overview}
                </p>

                {/* Checklist of Critical Components */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                  {activeIndustry.criticalComponents.map((comp) => (
                    <div
                      key={comp}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#0B7BC1] dark:text-[#38BDF8] shrink-0 mt-0.5" />
                      <span>{comp}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 3 Visual Sub-Component Cards with Images */}
              <div>
                <div className="text-xs font-mono font-bold text-slate-500 dark:text-slate-400 mb-3">
                  VISUAL COMPONENT &amp; TOOLING SUB-CATEGORIES FOR {activeIndustry.sector.toUpperCase()}:
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {activeIndustry.componentVisuals.map((cv) => (
                    <div
                      key={cv.name}
                      className="rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col justify-between group"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-950">
                        <img
                          src={cv.image}
                          alt={`${cv.name} — Rahul Industries Makarpura GIDC Vadodara`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3.5">
                        <div className="text-[11px] font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                          {cv.spec}
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5 leading-snug">
                          {cv.name}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  CUSTOM DRAWINGS, STEP FILES &amp; SAMPLE REVERSE-ENGINEERING ACCEPTED
                </div>
                <button
                  type="button"
                  onClick={() => onRequestIndustryQuote(activeIndustry.sector)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#E85D2A] hover:bg-[#d1491b] text-white transition-colors cursor-pointer shadow-sm"
                >
                  <span>Request Quote for {activeIndustry.sector}</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* PART 2: ALL 7 MAJOR CLIENTS WITH VISUAL CARDS (FROM PAGE 15 OF PPT BROCHURE) */}
        <section className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
            <div>
              <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8] mb-1">
                02. OUR MAJOR CLIENTS (VERBATIM FROM OFFICIAL BROCHURE PAGE 15)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Trusted by Leading OEMs Across Vadodara, Halol &amp; India
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              7 VERIFIED ENTERPRISE ACCOUNTS
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {MAJOR_CLIENTS.map((client) => (
              <div
                key={client.name}
                className="rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 overflow-hidden flex flex-col justify-between hover:border-[#0B7BC1] transition-all group"
              >
                <div>
                  <div className="h-32 w-full overflow-hidden bg-slate-950 relative border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={client.image}
                      alt={client.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                    <span className="absolute bottom-2 left-3 text-[11px] font-mono text-sky-300 font-semibold">
                      {client.location}
                    </span>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                        {client.name}
                      </h3>
                      <Building2 className="w-4 h-4 text-[#0B7BC1] shrink-0 mt-0.5" />
                    </div>
                    <div className="text-xs font-medium text-[#E85D2A] mb-2">
                      {client.sector}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {client.workScope}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {/* 8th Card: Approved Vendor List Onboarding */}
            <div className="rounded-xl p-5 bg-gradient-to-br from-[#0B7BC1] to-[#085a8f] text-white flex flex-col justify-between shadow-md">
              <div className="space-y-2">
                <div className="text-xs font-mono text-sky-200">
                  NEW VENDOR ONBOARDING
                </div>
                <h3 className="text-base font-bold leading-snug">
                  Onboard Rahul Industries to Your Approved Vendor List (AVL)
                </h3>
                <p className="text-xs text-sky-100 leading-relaxed">
                  Request our complete Makarpura GIDC plant audit package, GST/MSME credentials, and VMM-CMM sample inspection reports.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onRequestIndustryQuote('Vendor Registration & Audit')}
                className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#E85D2A] hover:bg-[#d1491b] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shadow-sm"
              >
                Request Vendor Dossier
              </button>
            </div>
          </div>
        </section>

        {/* PART 3: COMPLETE VERBATIM PDF PROFILE — ESTABLISHMENT (1995) & OUR GOAL */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0B7BC1]/10 flex items-center justify-center text-[#0B7BC1]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                  COMPANY PROFILE — ESTABLISHMENT (SINCE 1995)
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Three Decades of Precision Metal &amp; Plastic Engineering
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {COMPANY_INFO.pdfProfileNarratives.establishment.map((para, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B7BC1] shrink-0 mt-1" />
                  <p>{para}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E85D2A]/10 flex items-center justify-center text-[#E85D2A]">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-mono font-bold text-[#E85D2A]">
                  OUR GOAL — ONE-STOP ENGINEERING SOLUTION
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Problem-Solving, Customised Solutions &amp; Timely Delivery
                </h3>
              </div>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {COMPANY_INFO.pdfProfileNarratives.ourGoal.map((para, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E85D2A] shrink-0 mt-1" />
                  <p>{para}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PART 4: 6-POINT ENGINEERING COMMITMENT */}
        <section className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                03. OUR 6-POINT ENGINEERING COMMITMENT
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white mt-1">
                Partner-Led Accountability From Tool Design to Final Dispatch
              </h2>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-slate-400">
              <ShieldCheck className="w-4 h-4 text-[#E85D2A]" />
              <span>DIRECT SHOP-FLOOR OWNERSHIP BY ALL 4 PATEL PARTNERS</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {COMMITMENT_PILLARS.map((pillar, idx) => {
              const isHighlighted = activeCommitmentIdx === idx;
              return (
                <div
                  key={pillar.number}
                  onClick={() => setActiveCommitmentIdx(idx)}
                  className={`rounded-2xl p-6 border transition-all cursor-pointer flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-white dark:bg-[#111827] border-[#0B7BC1] shadow-md'
                      : 'bg-white/80 dark:bg-[#111827]/70 border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono mb-3">
                      <span className="text-[#E85D2A] font-bold">
                        COMMITMENT {pillar.number}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400">EST. 1995 CHARTER</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 leading-snug">
                      {pillar.title}
                    </h3>

                    <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8] mb-3">
                      {pillar.principle}
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {pillar.proofInPractice}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    <span>PARTNER ACCOUNTABILITY</span>
                    <span className="text-[#0B7BC1] dark:text-[#38BDF8] font-semibold">
                      VERIFIED ON SHOP FLOOR
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
};
