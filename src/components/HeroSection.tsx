import { useState } from 'react';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import { STUDIO_ASSETS, STUDIO_CONTACT } from '../data/studio';

interface HeroSectionProps {
  onOpenBooking: (packageId?: string) => void;
}

const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'The Craft', href: '#about' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio' },
  { id: 'packages', label: 'Packages', href: '#packages' },
];

export function HeroSection({ onOpenBooking }: HeroSectionProps) {
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section id="home" className="bg-[#FAFAFA] px-3 pt-3 sm:px-6 sm:pt-5">
      <div className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[28px] border border-black/10 bg-[#0D0D0D] text-white">
        {/* Background studio image with focal preservation */}
        <div className="absolute inset-0">
          <img
            src={STUDIO_ASSETS.heroStudio}
            alt="VIC OF LAGOS lead photographer seated on a green studio backdrop surrounded by parabolic softboxes, laptop tether station, gimbal, and drone"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[52%_42%] sm:object-[55%_40%]"
          />
          {/* Left-heavy dark vignette for clean editorial headline legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-[#0D0D0D]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/60"
          />
        </div>

        {/* 3-Zone Top Bar inside Hero Bento Container */}
        <header className="relative z-20 flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 sm:gap-8 sm:px-8 sm:py-5">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            onClick={() => setActiveNav('home')}
            className="font-display whitespace-nowrap shrink-0 text-base font-extrabold tracking-[-0.03em] text-white sm:text-lg"
          >
            {STUDIO_CONTACT.brandName}
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-2 md:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setActiveNav(link.id)}
                  className={`whitespace-nowrap shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#C6F135] text-[#0D0D0D]'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Primary Contact Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full bg-white py-1.5 pl-4 pr-1.5 text-xs font-semibold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F135] sm:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#0D0D0D]" aria-hidden="true" />
              <span className="tabular-nums">{STUDIO_CONTACT.phoneDisplay}</span>
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#0D0D0D] text-[#C6F135]">
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full bg-[#C6F135] px-3.5 py-2 text-xs font-bold text-[#0D0D0D] sm:hidden"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/40 text-white md:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="relative z-20 border-b border-white/10 bg-[#0D0D0D]/95 px-5 py-4 backdrop-blur-md md:hidden">
            <div className="flex flex-wrap gap-2">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => {
                    setActiveNav(link.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold ${
                    activeNav === link.id
                      ? 'bg-[#C6F135] text-[#0D0D0D]'
                      : 'border border-white/15 text-white/85'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={`tel:${STUDIO_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white/85 tabular-nums"
              >
                <Phone className="h-3.5 w-3.5 text-[#C6F135]" />
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        )}

        {/* Hero Content Grid */}
        <div className="relative z-10 grid grid-cols-1 items-end gap-10 px-5 pb-10 pt-14 sm:px-8 sm:pb-14 sm:pt-20 lg:grid-cols-12 lg:px-12 lg:pb-16 lg:pt-24">
          {/* Left Typographic Anchor */}
          <div className="lg:col-span-8">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
              Lagos Visual Production Studio · Est. Lagos, Nigeria
            </p>

            <h1
              className="font-display font-extrabold tracking-[-0.04em] text-white"
              style={{
                fontSize: 'clamp(3.2rem, 7vw, 6.5rem)',
                lineHeight: 0.94,
                textWrap: 'balance',
              }}
            >
              VIC OF LAGOS
            </h1>

            <p className="mt-5 max-w-xl text-xl font-semibold tracking-tight text-white/95 sm:text-2xl">
              Visuals That Command Attention.
            </p>

            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
              Editorial portraits, commercial campaigns, luxury Owambe storytelling, and raw Lagos
              documentary frames crafted under precision studio light.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex cursor-pointer items-center gap-3 whitespace-nowrap rounded-full bg-[#C6F135] py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F135]"
              >
                <span>Book a Session</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0D0D] text-[#C6F135] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href="#portfolio"
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/25 bg-black/35 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white hover:bg-white/10"
              >
                <span>Explore Work</span>
              </a>
            </div>
          </div>

          {/* Right Floating Glassmorphic Stat Badges */}
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
            <div className="w-full rounded-[20px] border border-white/15 bg-[#0D0D0D]/65 px-5 py-4 backdrop-blur-md sm:w-auto lg:w-64">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-3xl font-extrabold tracking-tight text-white tabular-nums">
                  500+
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                  Archive
                </span>
              </div>
              <p className="mt-1 text-sm font-medium text-white/85">500+ Shoots Delivered</p>
              <p className="mt-0.5 text-xs text-white/60">
                Editorial, fashion & ceremonial productions
              </p>
            </div>

            <div className="w-full rounded-[20px] border border-white/15 bg-[#0D0D0D]/65 px-5 py-4 backdrop-blur-md sm:w-auto lg:w-64">
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-display text-lg font-bold tracking-tight text-white">
                  Lagos & Nationwide
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                  Mobile
                </span>
              </div>
              <p className="mt-1 text-xs text-white/70">
                Victoria Island Studio · Mainland · Abuja · PH
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
