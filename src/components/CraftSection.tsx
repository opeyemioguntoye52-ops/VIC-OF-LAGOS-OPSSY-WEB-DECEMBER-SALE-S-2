import { ArrowUpRight, Aperture, Clock, MapPin, Sparkles } from 'lucide-react';
import { STUDIO_ASSETS, STUDIO_CONTACT } from '../data/studio';

interface CraftSectionProps {
  onOpenBooking: (packageId?: string) => void;
}

const CRAFT_PILLARS = [
  {
    icon: Aperture,
    title: 'Studio Lighting Mastery',
    description:
      'Precision parabolic octaboxes, optical snoot projections, and curved reflectors dialed for rich, true-to-tone skin rendering.',
  },
  {
    icon: Sparkles,
    title: 'Creative Direction',
    description:
      'Every frame is directed—from pose architecture and wardrobe contrast to custom arched set builds before the shutter drops.',
  },
  {
    icon: Clock,
    title: 'Fast 48-Hr Turnaround',
    description:
      'Tethered live review during your session followed by disciplined culling and editorial retouching delivered on schedule.',
  },
  {
    icon: MapPin,
    title: 'Lagos & Nationwide Crew',
    description:
      'Shoot inside our Lagos production sets or deploy our mobile strobe rig across Lagos Mainland, Island, and interstate.',
  },
];

export function CraftSection({ onOpenBooking }: CraftSectionProps) {
  return (
    <section id="about" className="bg-[#FAFAFA] px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Asymmetric Behind-The-Scenes Split Collage */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
          <figure className="group relative overflow-hidden rounded-[24px] border border-black/10 bg-[#0D0D0D] sm:col-span-7">
            <img
              src={STUDIO_ASSETS.craftGelSetup}
              alt="Behind-the-scenes studio lighting setup with warm amber background projection, curved silver reflector, and photographer framing a portrait"
              referrerPolicy="no-referrer"
              className="h-full min-h-[380px] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                  Set 01 · Lighting Rig
                </p>
                <p className="mt-0.5 text-sm font-semibold">
                  Optical Halo Projection & Curved Fill
                </p>
              </div>
            </figcaption>
          </figure>

          <figure className="group relative overflow-hidden rounded-[24px] border border-black/10 bg-[#0D0D0D] sm:col-span-5 sm:mt-10">
            <img
              src={STUDIO_ASSETS.craftArchSet}
              alt="Behind-the-scenes studio shoot featuring a model standing before recessed white architectural arches flanked by an octabox and tall silver reflector"
              referrerPolicy="no-referrer"
              className="h-full min-h-[340px] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
            />
            <figcaption className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
                Set 02 · Arch Stage
              </p>
              <p className="mt-0.5 text-sm font-semibold">
                Sculpted Archway & Silver Bounce
              </p>
            </figcaption>
          </figure>
        </div>

        {/* Editorial Copy & Pillars */}
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0D0D]/60">
              The Craft · Behind The Lens
            </p>

            <h2
              className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0D0D0D] sm:text-4xl lg:text-5xl"
              style={{ lineHeight: 1.03, textWrap: 'balance' }}
            >
              Intentional light and creative direction that makes every frame unforgettable.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#0D0D0D]/75">
              At VIC OF LAGOS, great imagery starts long before the camera clicks. We shape every
              session with calibrated studio modifiers, live tethered color checks, and calm on-set
              direction—so founders, creatives, and families step in front of the lens with total
              confidence.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#C6F135] py-2.5 pl-6 pr-2.5 text-sm font-bold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]"
              >
                <span>Schedule Studio Shoot</span>
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0D0D0D] text-[#C6F135]">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </button>

              <span className="text-xs font-medium text-[#0D0D0D]/65 tabular-nums">
                Direct Studio Line · {STUDIO_CONTACT.phoneDisplay}
              </span>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            {CRAFT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[20px] border border-black/10 bg-white p-5 transition-colors duration-200 hover:border-black/25"
                >
                  <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-black/10 bg-[#FAFAFA] text-[#0D0D0D]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-base font-bold tracking-tight text-[#0D0D0D]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#0D0D0D]/70">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
