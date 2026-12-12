import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Calendar, Check, ExternalLink, MapPin, MessageCircle, X } from 'lucide-react';
import {
  BOOKING_ADDONS,
  buildWhatsAppBookingUrl,
  formatNaira,
  SERVICE_PACKAGES,
  SHOOT_LOCATIONS,
  ShootLocation,
  STUDIO_CONTACT,
  TIME_SLOTS,
  TimeSlot,
} from '../data/studio';

interface BookingDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPackageId: string;
  onChangePackageId: (packageId: string) => void;
  initialStyleNote?: string;
}

export function BookingDrawer({
  isOpen,
  onClose,
  selectedPackageId,
  onChangePackageId,
  initialStyleNote = '',
}: BookingDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [location, setLocation] = useState<ShootLocation>('VIC OF LAGOS Studio');
  const [preferredDate, setPreferredDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<TimeSlot>('Afternoon Session');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; date?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const launchAnchorRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (initialStyleNote) {
      setNotes((prev) => {
        if (!prev.trim() || prev.startsWith('Inspired by:')) {
          return initialStyleNote;
        }
        return prev;
      });
    }
  }, [initialStyleNote]);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedUrl(null);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const activePackage = useMemo(() => {
    return (
      SERVICE_PACKAGES.find((pkg) => pkg.id === selectedPackageId) || SERVICE_PACKAGES[0]
    );
  }, [selectedPackageId]);

  const selectedAddons = useMemo(() => {
    return BOOKING_ADDONS.filter((addon) => selectedAddonIds.includes(addon.id));
  }, [selectedAddonIds]);

  const addonsTotal = useMemo(() => {
    return selectedAddons.reduce((sum, item) => sum + item.price, 0);
  }, [selectedAddons]);

  const totalEstimate = activePackage.price + addonsTotal;
  const depositAmount = Math.round(totalEstimate * 0.5);

  const todayIso = useMemo(() => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setSubmittedUrl(null);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: { name?: string; date?: string } = {};
    if (!clientName.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!preferredDate) {
      nextErrors.date = 'Please pick your preferred shoot date.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    const whatsappUrl = buildWhatsAppBookingUrl({
      clientName,
      packageName: `${activePackage.name} (${formatNaira(activePackage.price)})`,
      location,
      preferredDate,
      timeSlot,
      addonLabels: selectedAddons.map((a) => `${a.label} (+${formatNaira(a.price)})`),
      totalAmount: totalEstimate,
      depositAmount,
      notes,
    });

    setSubmittedUrl(whatsappUrl);

    requestAnimationFrame(() => {
      launchAnchorRef.current?.click();
    });
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Book a session with VIC OF LAGOS"
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-xl flex-col bg-[#FAFAFA] text-[#0D0D0D] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-black/10 bg-[#0D0D0D] px-6 py-5 text-white">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C6F135]">
              Direct-to-WhatsApp Booking
            </p>
            <h2 className="font-display mt-1 text-xl font-extrabold tracking-tight">
              Reserve Your Session
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/5 text-white transition-colors hover:border-[#C6F135] hover:text-[#C6F135]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col overflow-y-auto">
          <div className="flex-1 space-y-6 px-6 py-6">
            {/* Client Name */}
            <div>
              <label
                htmlFor="booking-client-name"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75"
              >
                Client Full Name *
              </label>
              <input
                id="booking-client-name"
                type="text"
                required
                placeholder="e.g. Tunde Bakare"
                value={clientName}
                onChange={(e) => {
                  setClientName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  setSubmittedUrl(null);
                }}
                className={`mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#0D0D0D] outline-none transition-colors placeholder:text-[#0D0D0D]/40 focus:border-[#0D0D0D] ${
                  errors.name ? 'border-red-600' : 'border-black/15'
                }`}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs font-medium text-red-600">{errors.name}</p>
              )}
            </div>

            {/* Service Package */}
            <div>
              <label
                htmlFor="booking-package"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75"
              >
                Service Package
              </label>
              <select
                id="booking-package"
                value={activePackage.id}
                onChange={(e) => {
                  onChangePackageId(e.target.value);
                  setSubmittedUrl(null);
                }}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-sm font-medium text-[#0D0D0D] outline-none transition-colors focus:border-[#0D0D0D]"
              >
                {SERVICE_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name} — {formatNaira(pkg.price)}
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-[#0D0D0D]/60">
                {activePackage.deliverables.join(' · ')}
              </p>
            </div>

            {/* Shoot Location */}
            <div>
              <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Shoot Location
              </span>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {SHOOT_LOCATIONS.map((loc) => {
                  const isActive = location === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => {
                        setLocation(loc);
                        setSubmittedUrl(null);
                      }}
                      className={`cursor-pointer rounded-2xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors ${
                        isActive
                          ? 'border-[#0D0D0D] bg-[#0D0D0D] text-[#C6F135]'
                          : 'border-black/15 bg-white text-[#0D0D0D] hover:border-black/35'
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Preferred Date & Time Slot */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="booking-date"
                  className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75"
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Preferred Date *
                </label>
                <input
                  id="booking-date"
                  type="date"
                  min={todayIso}
                  required
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                    setSubmittedUrl(null);
                  }}
                  className={`mt-2 w-full rounded-2xl border bg-white px-4 py-3 text-sm text-[#0D0D0D] outline-none transition-colors focus:border-[#0D0D0D] ${
                    errors.date ? 'border-red-600' : 'border-black/15'
                  }`}
                />
                {errors.date && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">{errors.date}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="booking-timeslot"
                  className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75"
                >
                  Time Slot
                </label>
                <select
                  id="booking-timeslot"
                  value={timeSlot}
                  onChange={(e) => {
                    setTimeSlot(e.target.value as TimeSlot);
                    setSubmittedUrl(null);
                  }}
                  className="mt-2 w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-sm font-medium text-[#0D0D0D] outline-none transition-colors focus:border-[#0D0D0D]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Optional Add-ons */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75">
                Optional Add-ons
              </span>
              <div className="mt-2 space-y-2">
                {BOOKING_ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 transition-colors ${
                        checked
                          ? 'border-[#0D0D0D] bg-white'
                          : 'border-black/10 bg-white hover:border-black/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="sr-only"
                        />
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                            checked
                              ? 'border-[#0D0D0D] bg-[#C6F135] text-[#0D0D0D]'
                              : 'border-black/25 bg-[#FAFAFA] text-transparent'
                          }`}
                        >
                          <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#0D0D0D]">{addon.label}</p>
                          <p className="text-xs text-[#0D0D0D]/60">{addon.detail}</p>
                        </div>
                      </div>
                      <span className="font-mono shrink-0 text-xs font-semibold text-[#0D0D0D] tabular-nums">
                        +{formatNaira(addon.price)}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Vision / Moodboard Notes */}
            <div>
              <label
                htmlFor="booking-notes"
                className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/75"
              >
                Brief Vision / Moodboard Notes
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Share outfit palette, brand reference, or creative direction..."
                value={notes}
                onChange={(e) => {
                  setNotes(e.target.value);
                  setSubmittedUrl(null);
                }}
                className="mt-2 w-full rounded-2xl border border-black/15 bg-white px-4 py-3 text-sm text-[#0D0D0D] outline-none transition-colors placeholder:text-[#0D0D0D]/40 focus:border-[#0D0D0D]"
              />
            </div>

            {/* Post-Submit Confirmation Link Fallback */}
            {submittedUrl && (
              <div className="rounded-2xl border border-[#0D0D0D] bg-[#0D0D0D] p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#C6F135]">
                  Booking Summary Ready
                </p>
                <p className="mt-1 text-xs text-white/80">
                  If WhatsApp did not open automatically in a new tab, use the direct button below
                  to send your pre-filled summary to {STUDIO_CONTACT.phoneDisplay}.
                </p>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#C6F135] px-4 py-2 text-xs font-bold text-[#0D0D0D]"
                >
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Sticky Live Calculation & WhatsApp Dispatch Footer */}
          <div className="border-t border-black/10 bg-white px-6 py-5">
            <div className="mb-4 flex items-center justify-between gap-4 rounded-2xl border border-black/10 bg-[#FAFAFA] px-4 py-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/60">
                  Estimated Total
                </p>
                <p className="font-mono mt-0.5 text-2xl font-bold text-[#0D0D0D] tabular-nums">
                  {formatNaira(totalEstimate)}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0D0D0D]/60">
                  50% Deposit to Lock Date
                </p>
                <p className="font-mono mt-0.5 text-base font-bold text-[#0D0D0D] tabular-nums">
                  {formatNaira(depositAmount)}
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="group flex w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[#C6F135] px-6 py-3.5 text-sm font-bold text-[#0D0D0D] transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D0D0D]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Confirm &amp; Send to WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              ref={launchAnchorRef}
              href={submittedUrl || STUDIO_CONTACT.whatsappBaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="sr-only"
              tabIndex={-1}
            >
              Send booking summary on WhatsApp
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
