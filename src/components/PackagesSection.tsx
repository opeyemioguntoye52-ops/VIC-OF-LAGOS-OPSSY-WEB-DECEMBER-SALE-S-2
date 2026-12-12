import { ArrowUpRight, Check } from 'lucide-react';
import { formatNaira, SERVICE_PACKAGES, ServicePackage } from '../data/studio';

interface PackagesSectionProps {
  selectedPackageId: string;
  onSelectPackage: (pkg: ServicePackage) => void;
}

export function PackagesSection({
  selectedPackageId,
  onSelectPackage,
}: PackagesSectionProps) {
  return (
    <section id="packages" className="bg-[#FAFAFA] px-3 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1400px]">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0D0D0D]/60">
              Service Packages & Rate Card · Nigerian Naira (₦)
            </p>
            <h2
              className="font-display mt-3 text-3xl font-extrabold tracking-[-0.03em] text-[#0D0D0D] sm:text-4xl lg:text-5xl"
              style={{ lineHeight: 1.02, textWrap: 'balance' }}
            >
              Transparent Lagos Studio & Outdoor Rates.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#0D0D0D]/70">
            Every package includes pre-shoot moodboarding, tethered studio preview, and a 50%
            commitment deposit to lock your production date.
          </p>
        </div>

        {/* 2x2 Editorial Rate Card Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {SERVICE_PACKAGES.map((pkg, index) => {
            const isDarkFeatured = Boolean(pkg.featured);
            const isSelected = selectedPackageId === pkg.id;
            const depositAmount = Math.round(pkg.price * 0.5);

            return (
              <div
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[28px] border p-6 transition-all duration-200 sm:p-8 ${
                  isDarkFeatured
                    ? 'border-black bg-[#0D0D0D] text-white'
                    : 'border-black/10 bg-white text-[#0D0D0D] hover:border-black/25'
                } ${isSelected ? 'ring-2 ring-[#C6F135] ring-offset-2 ring-offset-[#FAFAFA]' : ''}`}
              >
                <div>
                  {/* Package Kicker + Index */}
                  <div className="flex items-center justify-between gap-4">
                    <span
                      className={`text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        isDarkFeatured ? 'text-[#C6F135]' : 'text-[#0D0D0D]/55'
                      }`}
                    >
                      0{index + 1} · {pkg.category}
                    </span>

                    {isDarkFeatured && (
                      <span className="rounded-full bg-[#C6F135] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[#0D0D0D]">
                        Most Booked
                      </span>
                    )}
                  </div>

                  {/* Title & Price */}
                  <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-baseline">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">
                      {pkg.name}
                    </h3>
                    <div className="shrink-0 sm:text-right">
                      <p className="font-mono text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                        {formatNaira(pkg.price)}
                      </p>
                      <p
                        className={`mt-0.5 font-mono text-xs tabular-nums ${
                          isDarkFeatured ? 'text-white/60' : 'text-[#0D0D0D]/55'
                        }`}
                      >
                        50% Deposit: {formatNaira(depositAmount)}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isDarkFeatured ? 'text-white/75' : 'text-[#0D0D0D]/70'
                    }`}
                  >
                    {pkg.summary}
                  </p>

                  {/* Deliverables */}
                  <ul
                    className={`mt-6 grid grid-cols-1 gap-2.5 border-t pt-5 text-sm sm:grid-cols-2 ${
                      isDarkFeatured ? 'border-white/10' : 'border-black/10'
                    }`}
                  >
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <span
                          className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                            isDarkFeatured
                              ? 'bg-[#C6F135] text-[#0D0D0D]'
                              : 'bg-[#0D0D0D] text-[#C6F135]'
                          }`}
                        >
                          <Check className="h-2.5 w-2.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <span className={isDarkFeatured ? 'text-white/90' : 'text-[#0D0D0D]/85'}>
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Footer */}
                <div
                  className={`mt-7 flex items-center justify-between gap-4 border-t pt-5 ${
                    isDarkFeatured ? 'border-white/10' : 'border-black/10'
                  }`}
                >
                  <span
                    className={`text-xs font-medium ${
                      isDarkFeatured ? 'text-white/60' : 'text-[#0D0D0D]/60'
                    }`}
                  >
                    {pkg.duration} · {pkg.turnaround}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectPackage(pkg)}
                    className={`group inline-flex cursor-pointer items-center gap-2.5 whitespace-nowrap shrink-0 rounded-full py-2 pl-5 pr-2 text-xs font-bold transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isDarkFeatured
                        ? 'bg-[#C6F135] text-[#0D0D0D] focus-visible:outline-[#C6F135]'
                        : 'bg-[#0D0D0D] text-white focus-visible:outline-[#0D0D0D]'
                    }`}
                  >
                    <span>Select Package</span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center rounded-full ${
                        isDarkFeatured
                          ? 'bg-[#0D0D0D] text-[#C6F135]'
                          : 'bg-[#C6F135] text-[#0D0D0D]'
                      }`}
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
