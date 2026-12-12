import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import {
  FilterCategory,
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PortfolioItem,
} from '../data/studio';

interface PortfolioSectionProps {
  onBookStyle: (item: PortfolioItem) => void;
}

export function PortfolioSection({ onBookStyle }: PortfolioSectionProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All Work');
  const [lightboxItem, setLightboxItem] = useState<PortfolioItem | null>(null);

  const filteredItems =
    selectedFilter === 'All Work'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedFilter);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxItem(null);
      } else if (event.key === 'ArrowRight') {
        const currentIndex = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (currentIndex !== -1 && filteredItems.length > 1) {
          setLightboxItem(filteredItems[(currentIndex + 1) % filteredItems.length]);
        }
      } else if (event.key === 'ArrowLeft') {
        const currentIndex = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (currentIndex !== -1 && filteredItems.length > 1) {
          setLightboxItem(
            filteredItems[(currentIndex - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxItem, filteredItems]);

  const navigateLightbox = (direction: 'prev' | 'next') => {
    if (!lightboxItem || filteredItems.length <= 1) return;
    const currentIndex = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredItems.length
        : (currentIndex - 1 + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIndex]);
  };

  return (
    <section id="portfolio" className="bg-[#FAFAFA] px-3 py-4 sm:px-6">
      <div className="mx-auto max-w-[1400px] rounded-[28px] border border-black/10 bg-[#0D0D0D] px-5 py-12 text-white sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        {/* Section Header + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
              Selected Portfolio · Lagos Archive
            </p>
            <h2
              className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl"
              style={{ lineHeight: 1.02, textWrap: 'balance' }}
            >
              Stories That Speak Louder.
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter portfolio by photography style"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setSelectedFilter(filter)}
                  className={`cursor-pointer whitespace-nowrap shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F135] ${
                    isActive
                      ? 'bg-[#C6F135] text-[#0D0D0D]'
                      : 'border border-white/15 bg-white/5 text-white/80 hover:border-white/35 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Masonry Grid */}
        <div
          className={`mt-10 ${
            filteredItems.length >= 3
              ? 'columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3'
              : 'grid grid-cols-1 gap-6 md:grid-cols-2'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const masonryAspect =
              filteredItems.length >= 3
                ? idx === 1
                  ? 'aspect-[3/4]'
                  : idx === 3
                    ? 'aspect-[9/14]'
                    : 'aspect-[4/5]'
                : 'aspect-[4/5]';

            return (
              <article
                key={item.id}
                className="group relative break-inside-avoid overflow-hidden rounded-[22px] border border-white/10 bg-[#161616]"
              >
                <button
                  type="button"
                  onClick={() => setLightboxItem(item)}
                  className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F135]"
                >
                  <div className={`relative w-full overflow-hidden ${masonryAspect}`}>
                    <img
                      src={item.image}
                      alt={item.alt}
                      referrerPolicy="no-referrer"
                      className={`h-full w-full object-cover ${
                        item.objectPositionClass || 'object-center'
                      } transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
                    />

                    {/* Measured gradient scrim for legibility */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                    />

                    {/* Top-right expand cue */}
                    <span className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105 group-hover:border-[#C6F135] group-hover:text-[#C6F135]">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </span>

                    {/* Bottom Shoot Caption */}
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                        {item.category}
                      </p>
                      <h3 className="font-display mt-1 text-xl font-bold tracking-tight text-white">
                        {item.title}
                      </h3>
                      <div className="mt-1.5 flex items-center justify-between gap-3 text-xs text-white/75">
                        <span className="truncate">{item.location}</span>
                        <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-white">
                          View <ArrowUpRight className="h-3.5 w-3.5 text-[#C6F135]" />
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {/* Sleek Editorial Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Shoot details for ${lightboxItem.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-[28px] border border-white/15 bg-[#0D0D0D] text-white lg:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/60 text-white transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Media Column */}
            <div className="relative flex max-h-[55vh] items-center justify-center bg-[#050505] lg:col-span-7 lg:max-h-[92vh]">
              <img
                src={lightboxItem.image}
                alt={lightboxItem.alt}
                referrerPolicy="no-referrer"
                className="h-full max-h-[55vh] w-full object-contain lg:max-h-[88vh]"
              />

              {filteredItems.length > 1 && (
                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox('prev')}
                    aria-label="Previous portfolio photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox('next')}
                    aria-label="Next portfolio photo"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black/70 text-white backdrop-blur-sm transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Shoot Details Column */}
            <div className="flex flex-col justify-between overflow-y-auto p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                  {lightboxItem.category}
                </p>

                <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {lightboxItem.title}
                </h3>

                <dl className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      Location
                    </dt>
                    <dd className="mt-1 font-medium text-white">{lightboxItem.location}</dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      Lighting & Technical Setup
                    </dt>
                    <dd className="mt-1 font-medium text-white/90">{lightboxItem.lightingSetup}</dd>
                  </div>

                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/50">
                      Production Scope
                    </dt>
                    <dd className="mt-1 leading-relaxed text-white/80">
                      {lightboxItem.deliverableSummary}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="mb-3 text-xs text-white/60">
                  Want this exact aesthetic, lighting mood, and creative direction for your shoot?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    const target = lightboxItem;
                    setLightboxItem(null);
                    onBookStyle(target);
                  }}
                  className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#C6F135] px-6 py-3.5 text-sm font-bold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span>Book This Style</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
