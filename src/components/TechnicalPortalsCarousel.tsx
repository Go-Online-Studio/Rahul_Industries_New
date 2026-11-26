import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Layers,
  Wrench,
  ScanLine,
  Building2,
  PhoneCall,
} from 'lucide-react';
import { IMAGES } from '../data/rahulData';
import { type AppPage } from '../App';

interface TechnicalPortalsCarouselProps {
  onNavigate: (page: AppPage) => void;
}

interface PortalItem {
  id: string;
  page: AppPage;
  href: string;
  kicker: string;
  title: string;
  desc: string;
  image: string;
  icon: typeof Layers;
  cta: string;
}

const PORTALS: PortalItem[] = [
  {
    id: 'capabilities-portal',
    page: 'capabilities',
    href: '/capabilities',
    kicker: '01 · 6 CORE DIVISIONS',
    title: 'Capabilities & 20+ Visual Sub-Categories',
    desc: 'Plastic & Rubber Moulds, Press Dies, VMC Job Works, CNC Wire Cut, EDM Sparking, Jigs & 100T–200T Molding.',
    image: IMAGES.pressDieAssembly,
    icon: Layers,
    cta: 'Open Capabilities Page',
  },
  {
    id: 'machinery-portal',
    page: 'machinery',
    href: '/machinery',
    kicker: '02 · 23+ CNC & EDM FLEET',
    title: 'Tool Room Machinery & 15-Row Asset Table',
    desc: 'Inspect exact BFW, Cosmos, Electronica, Hi-Tech, Joemars, LMW & Yizumi makes, bed travels, and tonnages.',
    image: IMAGES.shopVmcHall,
    icon: Wrench,
    cta: 'Open Machinery Page',
  },
  {
    id: 'metrology-portal',
    page: 'machinery',
    href: '/machinery',
    kicker: '03 · VMM-CMM & 9 GAUGES',
    title: 'Optical Metrology Lab & Quality Control',
    desc: 'Vision Measuring Machine (VMM-CMM), Digital Height Gauges, Mitutoyo Micrometers, Bore Gauges & Slip Gauges.',
    image: IMAGES.metrologyLab,
    icon: ScanLine,
    cta: 'Inspect Metrology Lab',
  },
  {
    id: 'industries-portal',
    page: 'industries',
    href: '/industries',
    kicker: '04 · 5 SECTORS & 7 OEMS',
    title: 'Industries, Major Clients & 1995 Charter',
    desc: 'Banco, Schneider, Raychem, Safari, Freudenberg Gala, Pakona, Aanjaney + Space Research, Rail & Auto parts.',
    image: IMAGES.moldedNylonManifolds,
    icon: Building2,
    cta: 'Open Industries Page',
  },
  {
    id: 'contact-portal',
    page: 'contact',
    href: '/contact',
    kicker: '05 · CAD RFQ & 4 PARTNERS',
    title: 'Upload CAD Drawing & Direct Partner Hotlines',
    desc: 'Attach .STEP, .IGES, .DWG or .PDF blueprints or connect directly with Atul, Jetendra, Rahul & Rohan Patel.',
    image: IMAGES.shopWireCutHall,
    icon: PhoneCall,
    cta: 'Open RFQ & Contact Page',
  },
];

function getVisibleCardsCount(): number {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 768) return 2;
  return 1;
}

export const TechnicalPortalsCarousel: React.FC<TechnicalPortalsCarouselProps> = ({
  onNavigate,
}) => {
  const [visibleCount, setVisibleCount] = useState<number>(() => getVisibleCardsCount());
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [dragOffsetPx, setDragOffsetPx] = useState<number>(0);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const isPointerDownRef = useRef<boolean>(false);
  const startXRef = useRef<number | null>(null);
  const currentXRef = useRef<number | null>(null);
  const didDragRef = useRef<boolean>(false);

  const totalCards = PORTALS.length;
  const maxIndex = Math.max(0, totalCards - visibleCount);
  const totalStops = maxIndex + 1;

  // Keep visibleCount synced on window resize (Desktop: 3, Tablet: 2, Mobile: 1)
  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCardsCount();
      setVisibleCount(nextCount);
      setCurrentIndex((prev) => Math.min(prev, Math.max(0, totalCards - nextCount)));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [totalCards]);

  const goToIndex = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, index));
      setCurrentIndex(clamped);
    },
    [maxIndex]
  );

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  // Grab & Touch Swipe Handlers
  const handleDragStart = (clientX: number) => {
    isPointerDownRef.current = true;
    startXRef.current = clientX;
    currentXRef.current = clientX;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffsetPx(0);
  };

  const handleDragMove = (clientX: number) => {
    if (!isPointerDownRef.current || startXRef.current === null) return;
    currentXRef.current = clientX;
    const deltaX = clientX - startXRef.current;
    if (Math.abs(deltaX) > 8) {
      didDragRef.current = true;
    }
    const clamped = Math.max(-220, Math.min(220, deltaX));
    setDragOffsetPx(clamped);
  };

  const handleDragEnd = () => {
    if (!isPointerDownRef.current || startXRef.current === null) return;
    const endX = currentXRef.current ?? startXRef.current;
    const deltaX = endX - startXRef.current;
    const SWIPE_THRESHOLD = 50;

    isPointerDownRef.current = false;
    startXRef.current = null;
    currentXRef.current = null;
    setIsDragging(false);
    setDragOffsetPx(0);

    if (deltaX <= -SWIPE_THRESHOLD) {
      nextSlide();
    } else if (deltaX >= SWIPE_THRESHOLD) {
      prevSlide();
    }

    // Reset click guard shortly after pointer release
    setTimeout(() => {
      didDragRef.current = false;
    }, 80);
  };

  const slideWidthPct = 100 / visibleCount;
  const translatePct = currentIndex * slideWidthPct;

  const rangeStart = currentIndex + 1;
  const rangeEnd = Math.min(totalCards, currentIndex + visibleCount);

  return (
    <div className="space-y-6">
      {/* Single Clean Section Header + Slide Counter + Arrow Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <div className="text-xs font-mono font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
            03. EXPLORE DEDICATED TECHNICAL PAGES
          </div>
          <h2 className="text-xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight">
            Complete PDF Brochures &amp; Visual Catalogs by Department
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl pt-1">
            Swipe or use the controls to explore all 5 dedicated directories—capabilities, machine fleet, VMM-CMM optical lab, OEM industries, and direct partner RFQ.
          </p>
        </div>

        <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0">
          <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
            {visibleCount === 1
              ? `CARD 0${rangeStart} OF 0${totalCards}`
              : `CARDS 0${rangeStart}–0${rangeEnd} OF 0${totalCards}`}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous technical portal card"
              className="w-10 h-10 rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#0B7BC1] hover:text-[#0B7BC1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next technical portal card"
              className="w-10 h-10 rounded-xl bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#0B7BC1] hover:text-[#0B7BC1] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Sliding Carousel Viewport (Max 3 Cards on Desktop, 2 on Tablet, 1 on Mobile — Never Wraps) */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Dedicated Technical Pages Carousel"
        onMouseDown={(e) => handleDragStart(e.clientX)}
        onMouseMove={(e) => {
          if (!isPointerDownRef.current) return;
          handleDragMove(e.clientX);
        }}
        onMouseUp={handleDragEnd}
        onMouseLeave={() => {
          if (isPointerDownRef.current) handleDragEnd();
        }}
        onTouchStart={(e) => {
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
        className={`relative overflow-hidden -mx-2.5 py-1 select-none ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        <div
          className={`flex flex-nowrap will-change-transform ${
            isDragging ? '' : 'transition-transform duration-500 ease-out'
          }`}
          style={{
            transform: `translate3d(calc(-${translatePct}% + ${dragOffsetPx}px), 0, 0)`,
          }}
        >
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <div
                key={portal.id}
                className="shrink-0 px-2.5 flex"
                style={{ width: `${slideWidthPct}%` }}
              >
                <a
                  href={portal.href}
                  draggable={false}
                  onClick={(e) => {
                    e.preventDefault();
                    if (didDragRef.current) return;
                    onNavigate(portal.page);
                  }}
                  className="w-full rounded-2xl bg-[#F2F6FA] dark:bg-[#111827] border border-slate-200/90 dark:border-slate-800 hover:border-[#0B7BC1] overflow-hidden shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden bg-slate-950 relative border-b border-slate-200 dark:border-slate-800">
                      <img
                        src={portal.image}
                        alt={`${portal.title} — Rahul Industries Makarpura GIDC Vadodara`}
                        loading="lazy"
                        draggable={false}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center gap-1.5 text-[11px] sm:text-xs font-mono font-bold text-sky-300">
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{portal.kicker}</span>
                      </div>
                    </div>

                    <div className="p-4 sm:p-5 space-y-2">
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {portal.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                        {portal.desc}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 sm:px-5 py-3.5 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs sm:text-sm font-semibold text-[#0B7BC1] dark:text-[#38BDF8]">
                    <span>{portal.cta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Dots Indicator */}
      <div className="flex items-center justify-center gap-2 pt-1">
        {Array.from({ length: totalStops }).map((_, stopIdx) => {
          const isActive = currentIndex === stopIdx;
          return (
            <button
              key={stopIdx}
              type="button"
              onClick={() => goToIndex(stopIdx)}
              aria-label={`Show carousel position ${stopIdx + 1}`}
              aria-current={isActive ? 'true' : undefined}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                isActive
                  ? 'w-8 bg-[#0B7BC1]'
                  : 'w-2 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
              }`}
            />
          );
        })}
      </div>
    </div>
  );
};
