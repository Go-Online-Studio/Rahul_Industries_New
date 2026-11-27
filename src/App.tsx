import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  ArrowUp,
  Download,
  Mail,
  MapPin,
  Phone,
  AlertTriangle,
} from 'lucide-react';
import {
  COMPANY_INFO,
  HERO_METRICS,
  PARTNERS,
  MAJOR_CLIENTS,
  PPT_FACILITIES_SUMMARY,
  IMAGES,
} from './data/rahulData';
import {
  ROUTE_SEO_MAP,
  SITE_CONFIG,
  SITE_URL,
  GEO_FAQS,
  buildJsonLdGraph,
  type RouteKey,
} from './config/site';
import { AnimatedHeadline } from './components/AnimatedHeadline';
import { StickyNavbar } from './components/StickyNavbar';
import { VideoHeroSlider } from './components/VideoHeroSlider';
import { PinnedCapabilitiesSection } from './components/PinnedCapabilitiesSection';
import { BlueprintProcessSection } from './components/BlueprintProcessSection';
import { TechnicalPortalsCarousel } from './components/TechnicalPortalsCarousel';
import { CapabilitiesPage } from './components/CapabilitiesPage';
import { MachineryMetrologyVault } from './components/MachineryMetrologyVault';
import { IndustriesAndCommitmentSection } from './components/IndustriesAndCommitmentSection';
import { RfqAndContactSection } from './components/RfqAndContactSection';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type AppPage = RouteKey;

const NAV_ITEMS: { id: AppPage; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '/' },
  { id: 'capabilities', label: 'Capabilities', href: '/capabilities' },
  { id: 'machinery', label: 'Machinery', href: '/machinery' },
  { id: 'industries', label: 'Industries', href: '/industries' },
  { id: 'contact', label: 'Contact', href: '/contact' },
];

function resolvePageFromLocation(): AppPage {
  if (typeof window === 'undefined') return 'home';

  const rootAttr = document
    .getElementById('root')
    ?.getAttribute('data-initial-route') as AppPage | null;

  const rawPath = window.location.pathname
    .toLowerCase()
    .replace(/\.html$/, '')
    .replace(/\/+$/, '');

  if (rawPath === '' || rawPath === '/' || rawPath === '/index') {
    return rootAttr && rootAttr === '404' ? '404' : 'home';
  }
  if (rawPath === '/capabilities') return 'capabilities';
  if (rawPath === '/machinery') return 'machinery';
  if (rawPath === '/industries') return 'industries';
  if (rawPath === '/contact') return 'contact';
  if (rawPath === '/404') return '404';

  if (rootAttr && ROUTE_SEO_MAP[rootAttr]) {
    return rootAttr;
  }

  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() => resolvePageFromLocation());
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [focusedCapabilityId, setFocusedCapabilityId] = useState<string | null>(null);
  const [preselectedRfqService, setPreselectedRfqService] = useState<string>(
    'Plastic Injection Moulds & Rubber Moulds'
  );

  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroVisualRef = useRef<HTMLDivElement | null>(null);

  // Sync light/dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(resolvePageFromLocation());
      setIsMobileMenuOpen(false);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize <head> SEO, OpenGraph, Canonical & JSON-LD when navigating client-side
  useEffect(() => {
    const routeMeta = ROUTE_SEO_MAP[currentPage] || ROUTE_SEO_MAP.home;
    const canonicalUrl =
      routeMeta.path === '/' ? SITE_URL : `${SITE_URL}${routeMeta.path}`;

    document.title = routeMeta.title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', routeMeta.description);
    setMeta('meta[property="og:title"]', routeMeta.title);
    setMeta('meta[property="og:description"]', routeMeta.description);
    setMeta('meta[property="og:url"]', canonicalUrl);
    setMeta('meta[property="og:image:alt"]', routeMeta.ogImageAlt);
    setMeta('meta[name="twitter:title"]', routeMeta.title);
    setMeta('meta[name="twitter:description"]', routeMeta.description);

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', canonicalUrl);
    }

    const schemaEl = document.getElementById('static-jsonld-schema');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify(buildJsonLdGraph(currentPage));
    }
  }, [currentPage]);

  // Refresh ScrollTrigger & scroll to top when switching pages
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [currentPage]);

  // Lock body scroll when mobile offcanvas drawer is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Subtle Hero parallax on Home page (desktop only, respecting reduced motion)
  useEffect(() => {
    if (currentPage !== 'home') return;
    const heroEl = heroSectionRef.current;
    const visualEl = heroVisualRef.current;
    if (!heroEl || !visualEl) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      gsap.to(visualEl, {
        y: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      });
    });

    return () => mm.revert();
  }, [currentPage]);

  const navigateToPage = (page: AppPage, capabilityId?: string) => {
    if (capabilityId) {
      setFocusedCapabilityId(capabilityId);
    } else {
      setFocusedCapabilityId(null);
    }
    setCurrentPage(page);
    setIsMobileMenuOpen(false);

    if (typeof window !== 'undefined') {
      const targetPath = ROUTE_SEO_MAP[page]?.path || '/';
      if (window.location.pathname !== targetPath) {
        try {
          window.history.pushState({ page }, '', targetPath);
        } catch {
          // Ignore pushState restrictions in sandboxed environments
        }
      }
    }
  };

  const handleSelectServiceForRfq = (serviceName: string) => {
    setPreselectedRfqService(serviceName);
    navigateToPage('contact');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      id="top"
      className="min-h-screen bg-[#F2F6FA] dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 flex flex-col transition-colors duration-200 overflow-x-clip"
    >
      {/* STICKY SCROLL-REACTIVE NAVBAR WITH ANIMATION, PROGRESS BAR & SMOOTH OFFCANVAS DRAWER */}
      <StickyNavbar
        navItems={NAV_ITEMS}
        currentPage={currentPage}
        theme={theme}
        isMobileMenuOpen={isMobileMenuOpen}
        onNavigate={(page) => navigateToPage(page)}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        onSetMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* MULTI-PAGE ROUTER VIEWPORT */}
      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            {/* HOME TOP BANNER: FULL-VIEWPORT INTERACTIVE VIDEO SLIDER (GRAB, TOUCH SWIPE & AUTO-SLIDE, SINGLE H1 ON PAGE) */}
            <VideoHeroSlider
              onRequestQuote={() => navigateToPage('contact')}
              onExploreCapabilities={(capId) => navigateToPage('capabilities', capId)}
            />

            {/* HOME ABOUT SECTION (FORMER HERO BANNER PRESERVED AS ABOUT RAHUL INDUSTRIES OVERVIEW WITH H2 HEADING) */}
            <section
              id="about-rahul-industries"
              ref={heroSectionRef}
              aria-labelledby="about-rahul-heading"
              className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20 bg-[#F2F6FA] dark:bg-[#0B0F17] bg-cad-grid overflow-hidden border-t border-slate-200/90 dark:border-slate-800 transition-colors"
            >
              <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
                  {/* Left 7 Columns: Logo Lockup + Gap-Fixed Word-Wrap H2 Headline + About Rahul Industries Profile */}
                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      {/* Prominent Logo Badge + Unboxed Provenance */}
                      <div className="flex items-center gap-3">
                        <img
                          src={IMAGES.logo}
                          alt="Rahul Industries Official Logo — Makarpura GIDC Vadodara"
                          width={64}
                          height={64}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 sm:w-16 sm:h-16 rounded-full object-cover shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs font-mono text-slate-600 dark:text-slate-400">
                            <span className="text-[#E85D2A] font-bold">ABOUT RAHUL INDUSTRIES · SINCE 1995</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#0B7BC1] dark:text-[#38BDF8] font-semibold">
                              MAKARPURA GIDC, VADODARA
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm font-mono font-bold text-slate-800 dark:text-slate-200 mt-0.5 leading-snug">
                            One-Stop Precision Tool Room, Moulds, Dies &amp; CNC Job Works
                          </div>
                        </div>
                      </div>

                      {/* GSAP Word-Wrap Masked Headline (H2 so the page strictly has only one H1 in the Video Banner) */}
                      <div id="about-rahul-heading">
                        <AnimatedHeadline
                          as="h2"
                          triggerOnScroll={true}
                          delay={0.05}
                          stagger={0.038}
                          text="World-Class Precision Metal & Plastic Components, Moulds, Dies & VMC Job Works"
                          highlightWords={['Precision', 'Metal', 'Plastic', 'Moulds,', 'Dies', 'VMC']}
                          highlightClassName="text-[#0B7BC1] dark:text-[#38BDF8]"
                          className="text-2xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
                        />
                      </div>

                      <p className="text-xs sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                        Established in 1995 at 336/35/1-A, Makarpura GIDC, Vadodara, Gujarat, Rahul Industries combines 4 VMC centers (up to 1050×600×600 mm), 5 CNC EDM Wire Cut units, 3 EDM Sparking machines, 100T–200T Plastic Injection Molding, and VMM-CMM optical metrology under one roof—delivering the right product, at the right price, in your time frame.
                      </p>
                    </div>

                    {/* Balanced Action Row + Multi-Page Quick Portals (Full-width buttons on 340px mobile) */}
                    <div className="space-y-5 pt-1">
                      <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
                        <a
                          href="/contact"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToPage('contact');
                          }}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#0B7BC1] hover:bg-[#0966a3] transition-colors shadow-md cursor-pointer"
                        >
                          <span>Upload CAD &amp; Request Quote</span>
                          <ArrowRight className="w-4 h-4 shrink-0" />
                        </a>

                        <a
                          href="/capabilities"
                          onClick={(e) => {
                            e.preventDefault();
                            navigateToPage('capabilities');
                          }}
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#E85D2A] hover:bg-[#d1491b] transition-colors shadow-sm cursor-pointer"
                        >
                          <span>Explore All 6 Capabilities</span>
                        </a>

                        <a
                          href={COMPANY_INFO.brochurePptUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-300 dark:border-slate-700 transition-colors"
                        >
                          <Download className="w-4 h-4 text-[#0B7BC1] shrink-0" />
                          <span>Brochure PDF</span>
                        </a>
                      </div>

                      {/* Clean Unboxed Client Proof Strip */}
                      <div className="pt-4 border-t border-slate-200/90 dark:border-slate-800/90">
                        <div className="text-[11px] font-mono font-semibold text-slate-500 dark:text-slate-400 mb-1.5">
                          TRUSTED BY MAJOR OEMS ACROSS AUTOMOTIVE, SWITCHGEAR, RAILWAYS &amp; SPACE RESEARCH:
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-slate-700 dark:text-slate-300">
                          {MAJOR_CLIENTS.slice(0, 5).map((client, i) => (
                            <React.Fragment key={client.name}>
                              <span className="font-semibold text-slate-900 dark:text-white">
                                {client.name}
                              </span>
                              {i < 4 && (
                                <span aria-hidden="true" className="text-[#0B7BC1]">
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right 5 Columns: Real Makarpura GIDC Shop-Floor Showcase (LCP Optimized & 340px Responsive) */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div
                      ref={heroVisualRef}
                      className="relative h-full min-h-[320px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xl flex flex-col justify-between will-change-transform"
                    >
                      <div className="relative flex-1 min-h-[210px] sm:min-h-[250px] overflow-hidden bg-slate-950">
                        <img
                          src={IMAGES.shopWireCutHall}
                          alt="Rahul Industries 5-Unit CNC EDM Wire Cut Shop Floor in Makarpura GIDC, Vadodara"
                          loading="eager"
                          fetchPriority="high"
                          width={800}
                          height={520}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-transparent" />
                        <div className="absolute bottom-3 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-1 text-[11px] sm:text-xs font-mono text-white">
                          <span>MAKARPURA GIDC · 5-UNIT CNC WIRE CUT HALL</span>
                          <span className="text-sky-300 font-semibold">ELECTRONICA RI WC-1</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 p-3.5 sm:p-4 bg-white dark:bg-[#111827] border-t border-slate-200 dark:border-slate-800">
                        <button
                          type="button"
                          onClick={() => navigateToPage('machinery')}
                          className="bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#0B7BC1] rounded-xl p-3 sm:p-3.5 text-left transition-colors cursor-pointer"
                        >
                          <div className="text-[11px] font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                            4× VMC FLEET
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                            Cosmos &amp; BFW Centers
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            Up to 1050×600×600 mm →
                          </div>
                        </button>

                        <button
                          type="button"
                          onClick={() => navigateToPage('capabilities', 'injection-molding-production')}
                          className="bg-[#F2F6FA] dark:bg-slate-900/90 border border-slate-200/90 dark:border-slate-800 hover:border-[#E85D2A] rounded-xl p-3 sm:p-3.5 text-left transition-colors cursor-pointer"
                        >
                          <div className="text-[11px] font-mono font-bold text-[#E85D2A]">
                            MOLDING BAY
                          </div>
                          <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                            100T – 200T Production
                          </div>
                          <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                            Yizumi &amp; Gold Coin →
                          </div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4-Column KPI Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4 mt-8 sm:mt-10 pt-6 sm:pt-8 border-t border-slate-200/90 dark:border-slate-800/80">
                  {HERO_METRICS.map((item, idx) => (
                    <div
                      key={item.label}
                      className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 shadow-xs flex flex-col justify-between"
                    >
                      <div
                        className={`text-2xl sm:text-3xl font-display font-extrabold font-mono tabular-nums ${
                          idx % 2 === 0
                            ? 'text-[#0B7BC1] dark:text-[#38BDF8]'
                            : 'text-[#E85D2A]'
                        }`}
                      >
                        {item.value}
                      </div>
                      <div className="mt-2">
                        <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                          {item.label}
                        </div>
                        <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                          {item.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* HOME SECTION 01: COMPACT, UNCLIPPED PINNED CAPABILITIES STACK */}
            <PinnedCapabilitiesSection
              onExploreCapabilityPage={(capId) => navigateToPage('capabilities', capId)}
              onSelectServiceForRfq={handleSelectServiceForRfq}
            />

            {/* HOME SECTION 02: SPACIOUS 3-COLUMN CONCEPT-TO-PRODUCTION LIFECYCLE */}
            <BlueprintProcessSection
              onNavigateToContact={() => navigateToPage('contact')}
            />

            {/* HOME SECTION 03: DEDICATED PAGES 5-CARD CAROUSEL & FULL READABLE FACILITY SNAPSHOT */}
            <section className="py-12 sm:py-16 lg:py-20 bg-white dark:bg-[#0B0F17] border-t border-slate-200/90 dark:border-slate-800 transition-colors">
              <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12 sm:space-y-14">
                {/* 5-CARD TECHNICAL PORTALS CAROUSEL (MAX 3 ON DESKTOP, 2 ON TABLET, 1 ON MOBILE) */}
                <TechnicalPortalsCarousel onNavigate={(page) => navigateToPage(page)} />

                {/* FULL, CLEARLY READABLE 9-CATEGORY FACILITY SNAPSHOT (FROM BROCHURE PAGE 8: "OUR FACILITIES") */}
                <div className="p-4 sm:p-8 rounded-2xl bg-[#F2F6FA] dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-mono font-bold text-[#E85D2A]">
                        OUR FACILITIES — COMPLETE 9-DIVISION PLANT SUMMARY (BROCHURE PAGE 8)
                      </div>
                      <h3 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        25+ In-House CNC, Wire Cut, Spark EDM, Molding &amp; Tool Room Machines
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigateToPage('machinery')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B7BC1] hover:bg-[#0966a3] text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                    >
                      <span>Inspect Complete 15-Row Make &amp; Bed-Size Table</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </button>
                  </div>

                  {/* Spacious 3-Column Facility Grid (Horizontal Scroller with Fade on Mobile) */}
                  <div className="relative">
                    <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory gap-3.5 pb-2 pr-10 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-4 sm:overflow-visible sm:pb-0 sm:pr-0">
                      {PPT_FACILITIES_SUMMARY.map((f) => (
                        <div
                          key={f.srNo}
                          onClick={() => navigateToPage('machinery')}
                          className="shrink-0 w-[82%] max-w-[300px] snap-start sm:w-auto sm:max-w-none p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 hover:border-[#0B7BC1] cursor-pointer transition-all shadow-2xs hover:shadow-md flex items-start justify-between gap-3 sm:gap-4 group"
                        >
                          <div className="space-y-1.5 min-w-0">
                            <div className="text-[11px] font-mono font-semibold text-slate-400 dark:text-slate-500">
                              FACILITY 0{f.srNo}
                            </div>
                            <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-[#0B7BC1] dark:group-hover:text-[#38BDF8] transition-colors leading-snug">
                              {f.machine}
                            </h4>
                            <p className="text-xs font-mono text-slate-600 dark:text-slate-400 leading-relaxed break-words">
                              {f.makeAndSizes}
                            </p>
                          </div>

                          <div className="shrink-0 flex flex-col items-center justify-center px-3 py-2 rounded-xl bg-[#F2F6FA] dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                            <span className="text-lg sm:text-2xl font-mono font-extrabold text-[#0B7BC1] dark:text-[#38BDF8] tabular-nums leading-none">
                              {String(f.qty).padStart(2, '0')}
                            </span>
                            <span className="text-[10px] font-mono font-semibold text-slate-500 dark:text-slate-400 mt-1">
                              {f.qty === 1 ? 'UNIT' : 'UNITS'}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#F2F6FA] dark:from-[#111827] to-transparent sm:hidden"
                    />
                  </div>
                </div>

                {/* ENTITY-RICH GEO / AI CITATION FAQ & VADODARA DISAMBIGUATION BLOCK ON HOME */}
                <div className="p-4 sm:p-8 rounded-2xl bg-[#F2F6FA] dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
                    <div>
                      <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                        04. VERIFIED PLANT SPECIFICATIONS &amp; PROCUREMENT FAQ (MAKARPURA GIDC, VADODARA)
                      </div>
                      <h2 className="text-lg sm:text-2xl font-bold text-slate-900 dark:text-white mt-1">
                        Key Engineering Facts for OEM Procurement &amp; Technical Audits
                      </h2>
                    </div>
                    <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
                      EST. 1995 · 336/35/1-A, MAKARPURA GIDC, VADODARA – 390010
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {GEO_FAQS.map((faq) => (
                      <div
                        key={faq.question}
                        className="p-4 sm:p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 space-y-2"
                      >
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                          {faq.question}
                        </h3>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {currentPage === 'capabilities' && (
          <CapabilitiesPage
            initialCapabilityId={focusedCapabilityId}
            onSelectServiceForRfq={handleSelectServiceForRfq}
          />
        )}

        {currentPage === 'machinery' && <MachineryMetrologyVault />}

        {currentPage === 'industries' && (
          <IndustriesAndCommitmentSection
            onRequestIndustryQuote={(sector) =>
              handleSelectServiceForRfq(`Custom Tooling & Components for ${sector}`)
            }
          />
        )}

        {currentPage === 'contact' && (
          <RfqAndContactSection preselectedService={preselectedRfqService} />
        )}

        {currentPage === '404' && (
          <section className="py-20 bg-[#F2F6FA] dark:bg-[#0B0F17] bg-cad-grid min-h-[65vh] flex items-center justify-center px-4">
            <div className="max-w-xl w-full bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-10 text-center space-y-5 shadow-md">
              <div className="w-14 h-14 rounded-2xl bg-[#E85D2A]/10 text-[#E85D2A] mx-auto flex items-center justify-center">
                <AlertTriangle className="w-7 h-7" />
              </div>
              <div className="text-xs font-mono font-bold text-[#0B7BC1] dark:text-[#38BDF8]">
                ERROR 404 · RAHUL INDUSTRIES (MAKARPURA GIDC, VADODARA)
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                404 — Engineering Page Not Found
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                The requested URL could not be located. Choose one of our verified Makarpura GIDC, Vadodara engineering directories below:
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateToPage(item.id);
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#0B7BC1] hover:bg-[#0966a3] text-white transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* CENTER-ALIGNED INDUSTRIAL FOOTER */}
      <footer className="bg-white dark:bg-[#070A10] border-t border-slate-200/90 dark:border-slate-800/90 pt-12 pb-24 sm:py-14 text-xs text-slate-600 dark:text-slate-400 transition-colors">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-col items-center text-center space-y-8">
          {/* Top Centered Brand & Tagline */}
          <div className="flex flex-col items-center space-y-3 max-w-2xl">
            <img
              src={IMAGES.logo}
              alt="Rahul Industries Logo — Makarpura GIDC Vadodara"
              width={56}
              height={56}
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div className="text-xl sm:text-2xl font-display font-extrabold text-[#0B7BC1] dark:text-white">
              {COMPANY_INFO.name}
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {COMPANY_INFO.tagline}. Manufacturing plastic injection moulds, rubber moulds, cutting &amp; bending press tools, jigs &amp; fixtures, VMC job works, and CNC Wire Cut precision parts under one roof in Makarpura GIDC, Vadodara, Gujarat.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-slate-800 dark:text-slate-300 font-mono pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E85D2A] shrink-0" />
                <span>{COMPANY_INFO.address}</span>
              </span>
              <span className="hidden sm:inline text-slate-400">·</span>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1.5 hover:text-[#0B7BC1] transition-colors break-all"
              >
                <Mail className="w-3.5 h-3.5 text-[#E85D2A] shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </a>
            </div>
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              {SITE_CONFIG.openingHours.display}
            </div>
          </div>

          {/* Centered Multi-Page Navigation Links */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-6 gap-y-2.5 font-medium text-xs sm:text-sm text-slate-700 dark:text-slate-300"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  navigateToPage(item.id);
                }}
                className={`hover:text-[#0B7BC1] dark:hover:text-[#38BDF8] transition-colors cursor-pointer ${
                  currentPage === item.id ? 'text-[#0B7BC1] dark:text-[#38BDF8] font-bold' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Centered 4-Partner Direct Phone Cards */}
          <div className="w-full max-w-4xl pt-2">
            <div className="font-mono text-[11px] font-bold text-slate-500 dark:text-slate-400 mb-3">
              DIRECT PARTNER TELEPHONES (MAKARPURA GIDC, VADODARA)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PARTNERS.map((p) => (
                <a
                  key={p.name}
                  href={`tel:+${p.phoneRaw}`}
                  className="p-3 rounded-xl bg-[#F2F6FA] dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1] transition-colors flex flex-col items-center text-center"
                >
                  <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
                  <div className="font-mono text-[#0B7BC1] dark:text-[#38BDF8] font-semibold mt-0.5 tabular-nums">
                    {p.phoneDisplay}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Bottom Centered Copyright, Brochure PDF Links & Entity Disambiguation */}
          <div className="w-full pt-6 border-t border-slate-200 dark:border-slate-800/80 flex flex-col items-center justify-center gap-2.5 font-mono text-[11px] text-slate-500">
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <a
                href={COMPANY_INFO.brochurePptUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0B7BC1] transition-colors"
              >
                Official Presentation PDF
              </a>
              <span>·</span>
              <a
                href={COMPANY_INFO.brochureDocUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0B7BC1] transition-colors"
              >
                2025 Plant &amp; Machine Profile PDF
              </a>
              <span>·</span>
              <a
                href="/llms.txt"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0B7BC1] transition-colors"
              >
                AI / LLM Index (llms.txt)
              </a>
            </div>
            <div>
              © {new Date().getFullYear()} RAHUL INDUSTRIES, 336/35/1-A, MAKARPURA GIDC, VADODARA – 390010, GUJARAT. ALL RIGHTS RESERVED.
            </div>
          </div>
        </div>
      </footer>

      {/* THREE FLOATING ACTION BUTTONS (FABs):
          1. Back to Top (Smaller than the other two)
          2. Direct Call Button
          3. Direct WhatsApp Button (919429311498) */}
      <div className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex flex-col items-center gap-2 sm:gap-3">
        {/* 1. Smaller Back to Top FAB */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to Top"
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-slate-800 text-slate-800 dark:text-white border border-slate-300 dark:border-slate-700 hover:border-[#0B7BC1] hover:text-[#0B7BC1] shadow-md hover:shadow-lg flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>

        {/* 2. Larger Direct Phone Call FAB */}
        <a
          href={`tel:+${PARTNERS[0].phoneRaw}`}
          aria-label="Call Rahul Industries"
          title={`Call ${PARTNERS[0].name} (${PARTNERS[0].phoneDisplay})`}
          className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#0B7BC1] hover:bg-[#0966a3] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <Phone className="w-5 h-5" />
        </a>

        {/* 3. Larger WhatsApp FAB (919429311498) */}
        <a
          href={`https://wa.me/919429311498?text=${encodeURIComponent(
            'Hello Rahul Industries (Makarpura GIDC, Vadodara), I would like to inquire about precision tooling / CNC job work.'
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          title="WhatsApp Rahul Industries (+91 94293 11498)"
          className="w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#25D366] hover:bg-[#1ebe5a] text-white shadow-lg hover:shadow-xl flex items-center justify-center transition-transform hover:scale-105"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-6 h-6"
            aria-hidden="true"
          >
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824zm-3.423-14.416c-6.627 0-12 5.373-12 12 0 2.126.556 4.122 1.534 5.854l-1.534 5.612 5.758-1.51c1.693.918 3.633 1.444 5.698 1.444 6.627 0 12-5.373 12-12 0-6.627-5.373-12-11.456-12z" />
          </svg>
        </a>
      </div>
    </div>
  );
}
