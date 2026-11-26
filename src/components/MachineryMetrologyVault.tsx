import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, SlidersHorizontal, Eye, X, Download, CheckCircle2 } from 'lucide-react';
import {
  MACHINERY_LIST,
  PPT_FACILITIES_SUMMARY,
  METROLOGY_INSTRUMENTS,
  SHOP_FLOOR_GALLERY,
  COMPANY_INFO,
  IMAGES,
} from '../data/rahulData';
import { AnimatedHeadline } from './AnimatedHeadline';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

type VaultTab = 'all' | 'vmc-cnc' | 'wirecut-edm' | 'molding' | 'conventional' | 'metrology';

export const MachineryMetrologyVault: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VaultTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [lightboxImage, setLightboxImage] = useState<{
    title: string;
    caption: string;
    image: string;
    tag: string;
  } | null>(null);

  const tableBodyRef = useRef<HTMLDivElement | null>(null);
  const galleryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = tableBodyRef.current;
    if (!el) return;
    const rows = el.querySelectorAll('.vault-row-item');
    if (!rows.length) return;

    gsap.fromTo(
      rows,
      { y: 10, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.3,
        stagger: 0.025,
        ease: 'power2.out',
      }
    );
  }, [activeTab, searchQuery]);

  // Multi-column GSAP Parallax on the Shop-Floor Gallery
  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const col1 = gallery.querySelectorAll('.parallax-col-1');
      const col2 = gallery.querySelectorAll('.parallax-col-2');
      const col3 = gallery.querySelectorAll('.parallax-col-3');

      gsap.to(col1, {
        y: -22,
        ease: 'none',
        scrollTrigger: {
          trigger: gallery,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(col2, {
        y: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: gallery,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });

      gsap.to(col3, {
        y: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: gallery,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const filteredMachines = MACHINERY_LIST.filter((m) => {
    const matchesTab = activeTab === 'all' || m.category === activeTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      m.name.toLowerCase().includes(q) ||
      m.pdfExactName.toLowerCase().includes(q) ||
      m.make.toLowerCase().includes(q) ||
      m.capacity.toLowerCase().includes(q) ||
      m.workholdingAndNote.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  const filteredMetrology = METROLOGY_INSTRUMENTS.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    return (
      !q ||
      item.instrument.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.application.toLowerCase().includes(q) ||
      item.precisionClass.toLowerCase().includes(q)
    );
  });

  const tabs: { id: VaultTab; label: string; countLabel: string }[] = [
    { id: 'all', label: 'All Fleet & Metrology', countLabel: '25+ Assets' },
    { id: 'vmc-cnc', label: 'VMC & CNC Turning', countLabel: '4 VMC + 2 CNC' },
    { id: 'wirecut-edm', label: 'CNC Wire Cut & Spark EDM', countLabel: '5 WC + 3 EDM' },
    { id: 'molding', label: 'Injection Molding (100T–200T)', countLabel: '3 Units' },
    { id: 'conventional', label: 'Grinding, DRO Milling & Tool Room', countLabel: '8 Units' },
    { id: 'metrology', label: 'VMM-CMM & 9 Measuring Instruments', countLabel: '9 Systems' },
  ];

  return (
    <div className="bg-[#F2F6FA] dark:bg-[#0B0F17] min-h-screen transition-colors">
      {/* Page Hero Header */}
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
                Machinery &amp; Metrology
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl space-y-3">
              <div className="text-xs font-mono font-semibold tracking-wider text-[#0B7BC1] dark:text-[#38BDF8]">
                COMPLETE PLANT REGISTER · MAKARPURA GIDC, VADODARA (EST. 1995)
              </div>
              <AnimatedHeadline
                as="h1"
                triggerOnScroll={false}
                text="25+ CNC, Wire Cut, EDM & Molding Assets Verified by VMM-CMM Optical Metrology"
                highlightWords={['25+', 'CNC,', 'Wire', 'Cut,', 'VMM-CMM']}
                highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
                className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white"
              />
              <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                &ldquo;To achieve almost everything under one roof a company needs two things — experts and machines. We take pride in both.&rdquo; Inspect every machine category in our Makarpura GIDC, Vadodara facility with full-size shop-floor photos, exact bed sizes, makes, quantities, and our 9 quality measuring instruments below.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={COMPANY_INFO.brochureDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-semibold bg-[#0B7BC1] hover:bg-[#0966a3] text-white transition-colors shadow-sm"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>Download 2025 Machine List (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14 space-y-12 sm:space-y-16">
        {/* PART 1: VISUAL FACILITY SUMMARY CARDS (FROM PAGE 8 OF PPT BROCHURE: "OUR FACILITIES") */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-semibold text-[#E85D2A]">
                TABLE 01 · OFFICIAL PRESENTATION SUMMARY (&ldquo;OUR FACILITIES&rdquo; — PAGE 8)
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                9 Core Machine Shop Divisions (With Full-Size Shop-Floor Photography)
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              EVERY FACILITY CATEGORY PAIRED WITH ACTUAL MACHINE PHOTOGRAPHY
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {PPT_FACILITIES_SUMMARY.map((fac) => (
              <div
                key={fac.srNo}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900 relative border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={fac.image}
                      alt={`${fac.machine} — Rahul Industries Makarpura GIDC Vadodara`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-white font-mono text-xs font-bold">
                      SR. NO. 0{fac.srNo}
                    </div>
                    <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                      <span className="text-xs font-mono font-semibold text-sky-300">
                        INSTALLED CAPACITY
                      </span>
                      <span className="px-2.5 py-0.5 rounded bg-[#E85D2A] text-white font-mono text-xs font-bold tabular-nums">
                        QTY: {String(fac.qty).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5">
                      {fac.machine}
                    </h3>
                    <p className="text-xs font-mono text-slate-600 dark:text-slate-300 leading-relaxed">
                      {fac.makeAndSizes}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PART 2: DETAILED 16-ROW MAKE & BED-SIZE SPECIFICATION VAULT + METROLOGY TAB TABLE */}
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                TABLE 02 · DETAILED ASSET &amp; METROLOGY REGISTER (2025 PROFILE PAGE 2)
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                Complete Machine Makes, Bed Travel Dimensions, Tonnages &amp; VMM-CMM Lab
              </h2>
            </div>
          </div>

          {/* Filter Tabs + Search Input (340px responsive) */}
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-3.5 p-3 sm:p-3.5 bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer flex flex-wrap items-center gap-1.5 text-left ${
                      active
                        ? 'bg-[#0B7BC1] text-white font-semibold shadow-xs'
                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`font-mono text-[11px] ${
                        active ? 'text-white/90' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      ({tab.countLabel})
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative w-full xl:w-72">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search BFW, Cosmos, Electronica, Yizumi..."
                aria-label="Search machine makes, bed sizes, or metrology instruments"
                className="w-full pl-9 pr-8 py-2 bg-[#F2F6FA] dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0B7BC1]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          <div
            ref={tableBodyRef}
            className="bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm"
          >
            {activeTab !== 'metrology' && (
              <>
                <div className="px-6 py-3.5 bg-[#EAF1F8] dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#0B7BC1]" />
                    <span>
                      SHOWING {filteredMachines.length} VERIFIED MACHINE LINES FROM OFFICIAL PROFILE PDF
                    </span>
                  </div>
                  <div>DIMENSIONS IN MILLIMETERS (MM) · CLAMPING FORCE IN TONS (T)</div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/50">
                        <th className="py-3.5 px-5">SR.</th>
                        <th className="py-3.5 px-5">EXACT PDF MACHINE DESIGNATION</th>
                        <th className="py-3.5 px-5">MAKE / BRAND</th>
                        <th className="py-3.5 px-5">SIZE / CAPACITY</th>
                        <th className="py-3.5 px-5 text-center">QTY (2025 / PPT)</th>
                        <th className="py-3.5 px-5">APPLICATION &amp; WORKHOLDING</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 text-xs sm:text-sm">
                      {filteredMachines.map((m) => (
                        <tr
                          key={m.srNo}
                          className="vault-row-item hover:bg-[#F2F6FA] dark:hover:bg-slate-900/60 transition-colors"
                        >
                          <td className="py-4 px-5 font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                            {m.srNo}
                          </td>
                          <td className="py-4 px-5">
                            <div className="font-bold text-slate-900 dark:text-white">
                              {m.pdfExactName}
                            </div>
                            <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                              {m.categoryLabel}
                            </div>
                          </td>
                          <td className="py-4 px-5 font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                            {m.make}
                          </td>
                          <td className="py-4 px-5 font-mono text-slate-900 dark:text-white tabular-nums font-semibold">
                            {m.capacity}
                          </td>
                          <td className="py-4 px-5 text-center font-mono font-bold text-[#E85D2A] tabular-nums">
                            {m.qtyProfile2025 === m.qtyPptFacility
                              ? String(m.qtyProfile2025).padStart(2, '0')
                              : `${String(m.qtyProfile2025).padStart(2, '0')} (${m.qtyPptFacility} in PPT)`}
                          </td>
                          <td className="py-4 px-5 text-xs text-slate-600 dark:text-slate-300 max-w-md">
                            {m.workholdingAndNote}
                          </td>
                        </tr>
                      ))}
                      {filteredMachines.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                            No machine lines matched &ldquo;{searchQuery}&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* When 'metrology' or 'all' is selected, show the 9 Measuring Instruments Table inside the Vault */}
            {(activeTab === 'metrology' || activeTab === 'all') && (
              <div className={activeTab === 'all' ? 'border-t border-slate-200 dark:border-slate-800' : ''}>
                <div className="px-6 py-3.5 bg-[#EAF1F8] dark:bg-slate-900/90 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-700 dark:text-slate-300">
                  <div className="flex items-center gap-2 font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#E85D2A]" />
                    <span>
                      MEASURING INSTRUMENTS REGISTER ({filteredMetrology.length} OF 9 QUALITY SYSTEMS)
                    </span>
                  </div>
                  <div>ANCHORED BY VISION MEASURING MACHINE (VMM-CMM)</div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-800 text-[11px] font-mono text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-950/50">
                        <th className="py-3.5 px-5">SR.</th>
                        <th className="py-3.5 px-5">MEASURING INSTRUMENT (EXACT PDF LIST)</th>
                        <th className="py-3.5 px-5">METROLOGY TYPE</th>
                        <th className="py-3.5 px-5">PRECISION / RESOLUTION</th>
                        <th className="py-3.5 px-5">INSPECTION APPLICATION</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70 text-xs sm:text-sm">
                      {filteredMetrology.map((inst) => (
                        <tr
                          key={inst.srNo}
                          className="vault-row-item hover:bg-[#F2F6FA] dark:hover:bg-slate-900/60 transition-colors"
                        >
                          <td className="py-4 px-5 font-mono font-bold text-slate-500 dark:text-slate-400 tabular-nums">
                            {inst.srNo}
                          </td>
                          <td className="py-4 px-5 font-bold text-slate-900 dark:text-white">
                            {inst.instrument}
                          </td>
                          <td className="py-4 px-5 font-mono text-xs font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                            {inst.type}
                          </td>
                          <td className="py-4 px-5 font-mono text-xs font-bold text-[#E85D2A] tabular-nums">
                            {inst.precisionClass}
                          </td>
                          <td className="py-4 px-5 text-xs text-slate-600 dark:text-slate-300 max-w-md">
                            {inst.application}
                          </td>
                        </tr>
                      ))}
                      {filteredMetrology.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-sm text-slate-500">
                            No measuring instruments matched &ldquo;{searchQuery}&rdquo;.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* PART 3: ALL 9 MEASURING INSTRUMENTS WITH FULL-SIZE VISUAL CARDS */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            <div className="lg:col-span-7 space-y-3">
              <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                QUALITY ASSURANCE &amp; METROLOGY LAB (ALL 9 MEASURING INSTRUMENTS)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Vision Measuring Machine (VMM-CMM) &amp; Calibrated Inspection Suite
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every mould core, wire-cut gear profile, press-tool punch, and VMC manifold undergoes dimensional inspection before leaving our Makarpura GIDC facility. Below are all 9 measuring instruments listed in our official company profile with full-size visual cards:
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-mono text-slate-700 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B7BC1]" />
                  <span>Non-Contact 2D/3D VMM-CMM</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E85D2A]" />
                  <span>0.001 mm Digital Height &amp; Micrometer Suite</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#0B7BC1]" />
                  <span>Master Slip, Pin, Thread, Filler &amp; Radius Gauges</span>
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 relative">
                <img
                  src={IMAGES.metrologyLab}
                  alt="Vision Measuring Machine VMM-CMM and Metrology Lab"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs font-mono text-white">
                  <span>OPTICAL VMM-CMM &amp; GRANITE SURFACE PLATE</span>
                  <span className="text-sky-300 font-semibold">SUB-MICRON QC</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {METROLOGY_INSTRUMENTS.map((inst) => (
              <div
                key={inst.srNo}
                className="rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-slate-900 relative border-b border-slate-200 dark:border-slate-800">
                    <img
                      src={inst.image}
                      alt={inst.instrument}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 text-white font-mono text-xs font-bold">
                      INSTRUMENT #{inst.srNo}
                    </div>
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-xs font-mono text-white">
                      <span className="text-sky-300 font-semibold">PRECISION CLASS</span>
                      <span className="font-bold">{inst.precisionClass}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                      {inst.instrument}
                    </h3>
                    <div className="text-xs font-mono font-semibold text-[#E85D2A] mb-2">
                      {inst.type}
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {inst.application}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PART 4: MULTI-COLUMN GSAP PARALLAX SHOP-FLOOR GALLERY (PAGES 10–14 OF PPT BROCHURE) */}
        <section className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-mono font-semibold text-[#E85D2A] mb-1">
                AUTHENTIC MAKARPURA GIDC SHOP-FLOOR VERIFICATION (BROCHURE PAGES 10–14)
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                Inside Our Machine Shop: Wire Cut, EDM Sparking, VMC, Molding &amp; Tool Room
              </h2>
            </div>
            <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
              CLICK ANY PHOTO TO OPEN HIGH-RESOLUTION LIGHTBOX
            </div>
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 pb-8"
          >
            {SHOP_FLOOR_GALLERY.map((photo) => (
              <div
                key={photo.id}
                onClick={() => setLightboxImage(photo)}
                className={`parallax-col-${photo.column} group relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-sm hover:shadow-lg cursor-pointer will-change-transform`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-950">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500 dark:text-slate-400 mb-1.5">
                    <span className="font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                      {photo.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#E85D2A] font-semibold">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Zoom</span>
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                    {photo.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {photo.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Lightbox Modal */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="max-w-4xl w-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <div>
                <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                  {lightboxImage.tag}
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">
                  {lightboxImage.title}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="bg-slate-950 max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 text-xs text-slate-700 dark:text-slate-300 flex items-center justify-between">
              <span>{lightboxImage.caption}</span>
              <span className="font-mono text-slate-500">336/35/1-A, Makarpura GIDC, Vadodara</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
