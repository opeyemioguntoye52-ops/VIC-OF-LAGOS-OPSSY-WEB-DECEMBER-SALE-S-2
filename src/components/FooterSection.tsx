import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studio';

interface FooterSectionProps {
  onOpenBooking: (packageId?: string) => void;
}

export function FooterSection({ onOpenBooking }: FooterSectionProps) {
  return (
    <>
      <footer className="bg-[#FAFAFA] px-3 pb-6 pt-2 sm:px-6 sm:pb-8">
        <div className="mx-auto max-w-[1400px] rounded-[28px] border border-black/10 bg-[#0D0D0D] px-6 py-12 text-white sm:px-10 sm:py-16 lg:px-12">
          <div className="grid grid-cols-1 items-end gap-10 border-b border-white/10 pb-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                Ready When You Are · {STUDIO_CONTACT.studioCity}
              </p>
              <h2
                className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl"
                style={{ lineHeight: 1.0, textWrap: 'balance' }}
              >
                Create. Collaborate. Command the Frame.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C6F135] py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5"
              >
                <span>Book a Session</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0D0D] text-[#C6F135]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <a
                href={STUDIO_CONTACT.whatsappBaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
              >
                <Phone className="h-4 w-4 text-[#C6F135]" aria-hidden="true" />
                <span className="tabular-nums">{STUDIO_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 text-xs text-white/60 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-display text-sm font-bold text-white">
                {STUDIO_CONTACT.brandName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{STUDIO_CONTACT.studioAddress}</span>
              <span aria-hidden="true">·</span>
              <a
                href={`tel:${STUDIO_CONTACT.phoneDisplay.replace(/\s+/g, '')}`}
                className="tabular-nums text-white/80 hover:text-[#C6F135]"
              >
                {STUDIO_CONTACT.phoneDisplay}
              </a>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
              <a href="#home" className="hover:text-white">
                Home
              </a>
              <a href="#about" className="hover:text-white">
                The Craft
              </a>
              <a href="#portfolio" className="hover:text-white">
                Portfolio
              </a>
              <a href="#packages" className="hover:text-white">
                Packages
              </a>
            </nav>
          </div>
        </div>
      </footer>

      {/* Subtle Floating WhatsApp Quick-Chat Button */}
      <a
        href={STUDIO_CONTACT.whatsappBaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with VIC OF LAGOS on WhatsApp"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 rounded-full border border-black/15 bg-[#0D0D0D] px-4 py-2.5 text-xs font-bold text-white shadow-lg transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#C6F135] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6F135] sm:bottom-6 sm:right-6"
      >
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#C6F135] text-[#0D0D0D]">
          <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
        <span>WhatsApp Studio</span>
      </a>
    </>
  );
}
