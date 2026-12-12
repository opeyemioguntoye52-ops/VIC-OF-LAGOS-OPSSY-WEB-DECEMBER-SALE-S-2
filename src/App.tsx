import { useState } from 'react';
import { BookingDrawer } from './components/BookingDrawer';
import { CraftSection } from './components/CraftSection';
import { FooterSection } from './components/FooterSection';
import { HeroSection } from './components/HeroSection';
import { PackagesSection } from './components/PackagesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { PortfolioItem, SERVICE_PACKAGES, ServicePackage } from './data/studio';

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string>(SERVICE_PACKAGES[0].id);
  const [styleNote, setStyleNote] = useState<string>('');

  const handleOpenBooking = (packageId?: string) => {
    if (packageId) {
      setSelectedPackageId(packageId);
    }
    setDrawerOpen(true);
  };

  const handleBookPortfolioStyle = (item: PortfolioItem) => {
    setSelectedPackageId(item.packageId);
    setStyleNote(
      `Inspired by: ${item.title} (${item.category} · ${item.lightingSetup})`
    );
    setDrawerOpen(true);
  };

  const handleSelectPackage = (pkg: ServicePackage) => {
    setSelectedPackageId(pkg.id);
    setStyleNote('');
    setDrawerOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#0D0D0D]">
      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <CraftSection onOpenBooking={handleOpenBooking} />
        <PortfolioSection onBookStyle={handleBookPortfolioStyle} />
        <PackagesSection
          selectedPackageId={selectedPackageId}
          onSelectPackage={handleSelectPackage}
        />
      </main>

      <FooterSection onOpenBooking={handleOpenBooking} />

      <BookingDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        selectedPackageId={selectedPackageId}
        onChangePackageId={setSelectedPackageId}
        initialStyleNote={styleNote}
      />
    </div>
  );
}
