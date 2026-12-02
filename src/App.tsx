import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ArchitectureSection } from './components/ArchitectureSection';
import { CocktailsSection } from './components/CocktailsSection';
import { Footer } from './components/Footer';
import { GastronomySection } from './components/GastronomySection';
import { HeroSection } from './components/HeroSection';
import { ManifestoSection } from './components/ManifestoSection';
import { Navbar } from './components/Navbar';
import { ReservationModal } from './components/ReservationModal';
import { ReservationsSection } from './components/ReservationsSection';

export default function App() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#171713] text-[#E6D8BB] flex flex-col">
        <Navbar onOpenReservation={() => setReservationModalOpen(true)} />

        <main className="flex-1">
          <HeroSection onOpenReservation={() => setReservationModalOpen(true)} />
          <ManifestoSection />
          <GastronomySection />
          <CocktailsSection />
          <ArchitectureSection />
          <ReservationsSection />
        </main>

        <Footer />

        <ReservationModal
          isOpen={reservationModalOpen}
          onClose={() => setReservationModalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
