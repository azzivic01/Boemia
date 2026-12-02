import { useEffect } from 'react';
import { X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ReservationConciergeForm } from './ReservationsSection';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#171713]/85 backdrop-blur-sm"
        aria-hidden="true"
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#E6D8BB] text-[#171713] border border-[#B58A4B]/50 p-6 sm:p-9 shadow-2xl">
        <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-[#493022]/20">
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#493022]">
              {BRAND_CONFIG.brandName} · Concierge
            </p>
            <h2
              id="reservation-modal-title"
              className="font-serif text-3xl sm:text-4xl text-[#171713] mt-1"
            >
              Reservar Experiência
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de reserva"
            className="w-10 h-10 inline-flex items-center justify-center text-[#171713]/75 hover:text-[#171713] border border-[#493022]/20 hover:border-[#493022] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <ReservationConciergeForm compact />
      </div>
    </div>
  );
}
