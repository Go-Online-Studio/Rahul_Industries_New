import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { COMPANY_INFO, IMAGES, PARTNERS } from '../data/rahulData';
import { type AppPage } from '../App';

export interface NavItem {
  id: AppPage;
  label: string;
  href: string;
}

interface StickyNavbarProps {
  navItems: NavItem[];
  currentPage: AppPage;
  theme: 'light' | 'dark';
  isMobileMenuOpen: boolean;
  onNavigate: (page: AppPage) => void;
  onToggleTheme: () => void;
  onSetMobileMenuOpen: (open: boolean) => void;
}

export const StickyNavbar: React.FC<StickyNavbarProps> = ({
  navItems,
  currentPage,
  theme,
  isMobileMenuOpen,
  onNavigate,
  onToggleTheme,
  onSetMobileMenuOpen,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const navContainerRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Smooth scroll listener for sticky morphing + real-time scroll progress hairline
  useEffect(() => {
    let rafId: number | null = null;

    const updateScrollState = () => {
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      setIsScrolled(scrollY > 18);
      setScrollProgress(progress);
      rafId = null;
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [currentPage]);

  // Animated gliding underline indicator for active desktop nav link
  const syncActiveIndicator = () => {
    const activeEl = linkRefs.current[currentPage];
    const navEl = navContainerRef.current;
    if (!activeEl || !navEl) {
      setIndicatorStyle((prev) => ({ ...prev, opacity: 0 }));
      return;
    }

    setIndicatorStyle({
      left: activeEl.offsetLeft + 10,
      width: Math.max(0, activeEl.offsetWidth - 20),
      opacity: 1,
    });
  };

  useLayoutEffect(() => {
    syncActiveIndicator();
    window.addEventListener('resize', syncActiveIndicator);
    return () => window.removeEventListener('resize', syncActiveIndicator);
  }, [currentPage, isScrolled]);

  // Close offcanvas drawer with Escape key for keyboard accessibility
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onSetMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen, onSetMobileMenuOpen]);

  return (
    <>
      {/* STICKY SCROLL-REACTIVE HEADER WITH MORPH ANIMATION & READING PROGRESS BAR */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ease-out ${
          isScrolled
            ? 'bg-white/90 dark:bg-[#0B0F17]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/90 shadow-lg shadow-slate-900/[0.06] dark:shadow-black/40'
            : 'bg-white/98 dark:bg-[#0B0F17]/98 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/80 shadow-2xs'
        }`}
      >
        <div
          className={`max-w-[1360px] mx-auto flex items-center justify-between gap-2 sm:gap-5 px-3.5 sm:px-6 lg:px-10 transition-all duration-300 ease-out ${
            isScrolled ? 'py-2 sm:py-2.5' : 'py-3 sm:py-3.5'
          }`}
        >
          {/* Left: Official Logo + Brand Lockup (smooth scale on scroll) */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home');
            }}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 group"
          >
            <img
              src={IMAGES.logo}
              alt="Rahul Industries Official Logo — Makarpura GIDC Vadodara"
              width={40}
              height={40}
              referrerPolicy="no-referrer"
              className={`rounded-full object-contain bg-white p-0.5 border border-[#0B7BC1]/60 shadow-2xs shrink-0 transition-all duration-300 group-hover:scale-105 group-hover:border-[#E85D2A] ${
                isScrolled ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-9 h-9 sm:w-10 sm:h-10'
              }`}
            />
            <div className="min-w-0">
              <span
                className={`block font-display font-extrabold tracking-tight text-[#0B7BC1] dark:text-white leading-none truncate transition-all duration-300 ${
                  isScrolled ? 'text-[15px] sm:text-lg' : 'text-base sm:text-xl'
                }`}
              >
                Rahul Industries
              </span>
              <span className="block text-[9px] sm:text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                MAKARPURA GIDC · EST. 1995
              </span>
            </div>
          </a>

          {/* Center: 5 Desktop Navigation Links with Smooth Sliding Active Indicator */}
          <nav
            ref={navContainerRef}
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-1.5 relative py-1"
          >
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <a
                  key={item.id}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 rounded-lg text-sm transition-all duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#0B7BC1] dark:text-[#38BDF8] font-bold bg-[#0B7BC1]/[0.07] dark:bg-[#38BDF8]/10'
                      : 'text-slate-600 dark:text-slate-300 font-medium hover:text-slate-950 dark:hover:text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {/* Gliding Accent Active Bar */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 h-[2.5px] rounded-full bg-[#E85D2A] transition-all duration-300 ease-out"
              style={{
                left: `${indicatorStyle.left}px`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />
          </nav>

          {/* Right: Quick Call (lg+) + Icon-Only Theme Switcher + Animated Quote CTA + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Instant Partner Call Shortcut (Desktop lg+) */}
            <a
              href={`tel:+${PARTNERS[0].phoneRaw}`}
              aria-label={`Call Rahul Industries at ${PARTNERS[0].phoneDisplay}`}
              title={`Call ${PARTNERS[0].name}: ${PARTNERS[0].phoneDisplay}`}
              className="hidden lg:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1] hover:text-[#0B7BC1] dark:hover:text-[#38BDF8] transition-all"
            >
              <Phone className="w-3.5 h-3.5 text-[#0B7BC1] dark:text-[#38BDF8] shrink-0" />
              <span>{PARTNERS[0].phoneDisplay}</span>
            </a>

            {/* Icon-Only Theme Toggle Button (Animated Sun/Moon Transition, No Text) */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl bg-[#F2F6FA] dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1] hover:scale-105 active:scale-95 transition-all cursor-pointer overflow-hidden"
              aria-label="Toggle theme"
              title={theme === 'light' ? 'Switch to Dark Theme' : 'Switch to Light Theme'}
            >
              <span
                className={`inline-flex transition-transform duration-300 ease-out ${
                  theme === 'dark' ? 'rotate-180' : 'rotate-0'
                }`}
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-[#0B7BC1]" />
                ) : (
                  <Sun className="w-4 h-4 text-[#E85D2A]" />
                )}
              </span>
            </button>

            {/* Primary Request Quote CTA */}
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#0B7BC1] hover:bg-[#0966a3] active:scale-[0.98] rounded-xl transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-xs hover:shadow-md group"
            >
              <span>Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 shrink-0" />
            </a>

            {/* Mobile Offcanvas Trigger Button */}
            <button
              type="button"
              onClick={() => onSetMobileMenuOpen(true)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-offcanvas-drawer"
              className="md:hidden w-9 h-9 sm:w-10 sm:h-10 inline-flex items-center justify-center rounded-xl bg-[#F2F6FA] dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 hover:border-[#0B7BC1] active:scale-95 transition-all cursor-pointer"
              aria-label="Open navigation menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Real-Time Scroll Reading Progress Hairline along Navbar Bottom Edge */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden pointer-events-none"
        >
          <div
            className="h-full w-full origin-left bg-gradient-to-r from-[#0B7BC1] via-[#38BDF8] to-[#E85D2A] transition-opacity duration-200 will-change-transform"
            style={{
              transform: `scaleX(${scrollProgress})`,
              opacity: scrollProgress > 0.005 ? 1 : 0,
            }}
          />
        </div>
      </header>

      {/* MOBILE OFFCANVAS SLIDE-OVER NAVIGATION DRAWER (SMOOTH SLIDE-IN / SLIDE-OUT + STAGGERED LINKS) */}
      <div
        id="mobile-offcanvas-drawer"
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-50 md:hidden flex justify-end transition-all duration-300 ${
          isMobileMenuOpen ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
        }`}
      >
        {/* Smooth Animated Backdrop Overlay */}
        <div
          onClick={() => onSetMobileMenuOpen(false)}
          className={`fixed inset-0 bg-slate-950/60 backdrop-blur-xs transition-opacity duration-300 ease-in-out ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          aria-hidden="true"
        />

        {/* Smooth Slide-In / Slide-Out Offcanvas Drawer Panel */}
        <aside
          aria-label="Mobile Navigation Drawer"
          className={`relative z-10 w-[86%] max-w-[310px] bg-white dark:bg-[#0E1420] h-full border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col justify-between p-5 overflow-y-auto transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="space-y-5">
            {/* Offcanvas Top Header */}
            <div className="flex items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={IMAGES.logo}
                  alt="Rahul Industries Logo"
                  width={36}
                  height={36}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-contain bg-white p-0.5 border border-[#0B7BC1] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-base font-display font-extrabold text-[#0B7BC1] dark:text-white leading-none truncate">
                    Rahul Industries
                  </div>
                  <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    EST. 1995 · VADODARA
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSetMobileMenuOpen(false)}
                className="w-9 h-9 rounded-lg bg-[#F2F6FA] dark:bg-slate-900 border border-slate-200 dark:border-slate-800 inline-flex items-center justify-center text-slate-700 dark:text-slate-300 hover:border-[#0B7BC1] active:scale-95 transition-all cursor-pointer shrink-0"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Staggered Navigation Links */}
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
              {navItems.map((item, idx) => {
                const isActive = currentPage === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.id);
                    }}
                    style={{
                      transitionDelay: isMobileMenuOpen ? `${idx * 40}ms` : '0ms',
                    }}
                    className={`w-full text-left px-4 py-3 rounded-xl font-medium text-sm flex items-center justify-between transition-all duration-300 cursor-pointer ${
                      isMobileMenuOpen
                        ? 'opacity-100 translate-x-0'
                        : 'opacity-0 translate-x-4'
                    } ${
                      isActive
                        ? 'bg-[#0B7BC1] text-white font-bold shadow-xs'
                        : 'text-slate-700 dark:text-slate-200 hover:bg-[#F2F6FA] dark:hover:bg-slate-900'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      className={`text-xs font-mono ${
                        isActive ? 'text-sky-100' : 'text-slate-400'
                      }`}
                    >
                      0{idx + 1}
                    </span>
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Offcanvas Bottom Quick Contact & CTA */}
          <div className="pt-5 border-t border-slate-200 dark:border-slate-800 space-y-4">
            <div className="text-xs text-slate-600 dark:text-slate-400 space-y-1.5">
              <div className="font-mono font-bold text-slate-900 dark:text-white">
                MAKARPURA GIDC PLANT, VADODARA
              </div>
              <p className="leading-relaxed">{COMPANY_INFO.address}</p>
              <a
                href={`tel:+${PARTNERS[0].phoneRaw}`}
                className="inline-flex items-center gap-1.5 font-mono text-[#0B7BC1] dark:text-[#38BDF8] font-semibold"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" />
                <span>{PARTNERS[0].phoneDisplay}</span>
              </a>
            </div>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="w-full py-3 px-4 rounded-xl text-xs font-semibold text-white bg-[#E85D2A] hover:bg-[#d1491b] active:scale-[0.98] transition-all cursor-pointer shadow-sm inline-flex items-center justify-center gap-1.5"
            >
              <span>Upload CAD &amp; Request Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};
