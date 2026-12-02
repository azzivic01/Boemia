import { FormEvent, useState } from 'react';
import { Calendar, Check, ExternalLink, MapPin, MessageCircle } from 'lucide-react';
import {
  BRAND_CONFIG,
  ReservationOccasion,
  buildWhatsAppReservationUrl,
} from '../config/brand';
import { EditorialReveal, EditorialRule } from './motion/EditorialReveal';

interface ReservationFormProps {
  compact?: boolean;
  onSuccess?: () => void;
}

const TIME_SLOTS = ['18h30', '19h30', '20h30', '21h30', '22h30'];

export function ReservationConciergeForm({
  compact = false,
  onSuccess,
}: ReservationFormProps) {
  const [occasionId, setOccasionId] =
    useState<ReservationOccasion['id']>('mesa');
  const [guestName, setGuestName] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('20h30');
  const [partySize, setPartySize] = useState('2');
  const [notes, setNotes] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedSummary, setPreparedSummary] = useState<string>('');

  const selectedOccasion =
    BRAND_CONFIG.occasions.find((o) => o.id === occasionId) ??
    BRAND_CONFIG.occasions[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const trimmedName = guestName.trim();
    if (trimmedName.length < 2) {
      setErrorMessage('Informe seu nome completo para registrarmos a solicitação.');
      return;
    }

    if (!date) {
      setErrorMessage('Selecione a data desejada para a reserva.');
      return;
    }

    const numGuests = Number(partySize);
    if (!Number.isFinite(numGuests) || numGuests < 1 || numGuests > 60) {
      setErrorMessage('Informe uma quantidade válida de convidados (entre 1 e 60).');
      return;
    }

    const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });

    const whatsappMessage = [
      `Olá, equipe ${BRAND_CONFIG.brandName}. Gostaria de solicitar uma reserva:`,
      `• Experiência: ${selectedOccasion.label}`,
      `• Nome: ${trimmedName}`,
      `• Data: ${formattedDate} às ${timeSlot}`,
      `• Convidados: ${numGuests} ${numGuests === 1 ? 'pessoa' : 'pessoas'}`,
      notes.trim() ? `• Preferências: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedSummary(whatsappMessage);
    setPreparedUrl(buildWhatsAppReservationUrl(whatsappMessage));
    onSuccess?.();
  };

  if (preparedUrl) {
    return (
      <div className="space-y-6 p-6 sm:p-8 bg-[#171713] text-[#E6D8BB] border border-[#B58A4B]/40">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 flex items-center justify-center bg-[#526044] text-[#E6D8BB] shrink-0">
            <Check className="w-4 h-4" />
          </div>
          <div>
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B58A4B]">
              Solicitação Pronta para Envio
            </p>
            <h4 className="font-serif text-2xl text-[#E6D8BB] mt-1">
              Concierge via WhatsApp
            </h4>
          </div>
        </div>

        <p className="text-sm text-[#E6D8BB]/75 leading-relaxed">
          Revise os detalhes abaixo e finalize o envio diretamente com nossa recepção pelo WhatsApp oficial da casa:
        </p>

        <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed p-4 bg-[#211d18] border border-[#E6D8BB]/12 text-[#E6D8BB]/90">
          {preparedSummary}
        </pre>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#B58A4B] text-[#171713] text-xs font-semibold tracking-[0.15em] uppercase hover:bg-[#c99c58] transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enviar no WhatsApp</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setPreparedUrl(null)}
            className="px-5 py-3.5 border border-[#E6D8BB]/25 text-xs tracking-[0.14em] uppercase text-[#E6D8BB]/80 hover:border-[#B58A4B] hover:text-[#E6D8BB] transition-colors cursor-pointer whitespace-nowrap"
          >
            Editar Dados
          </button>
        </div>

        <p className="text-[11px] text-[#E6D8BB]/50">
          {BRAND_CONFIG.contact.demonstrativeNotice}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Experience selector */}
      <div className="space-y-2.5">
        <label className="block text-[11px] tracking-[0.18em] uppercase font-semibold opacity-75">
          Tipo de Experiência
        </label>
        <div
          className={`grid gap-2.5 ${
            compact ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'
          }`}
        >
          {BRAND_CONFIG.occasions.map((occ) => {
            const active = occ.id === occasionId;
            return (
              <button
                key={occ.id}
                type="button"
                onClick={() => setOccasionId(occ.id)}
                className={`p-3.5 text-left border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171713] text-[#E6D8BB] border-[#171713]'
                    : 'bg-transparent border-[#493022]/25 hover:border-[#493022]/60'
                }`}
              >
                <span className="block font-serif text-lg leading-tight">
                  {occ.label}
                </span>
                <span
                  className={`block mt-1 text-[11px] tabular-nums ${
                    active ? 'text-[#B58A4B]' : 'opacity-65'
                  }`}
                >
                  {occ.capacityRange}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2 space-y-1.5">
          <label
            htmlFor={compact ? 'modal-guest-name' : 'section-guest-name'}
            className="block text-[11px] tracking-[0.16em] uppercase font-medium opacity-75"
          >
            Nome Completo
          </label>
          <input
            id={compact ? 'modal-guest-name' : 'section-guest-name'}
            type="text"
            required
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            placeholder="Ex.: Mariana Vasconcelos"
            className="w-full px-3.5 py-3 bg-transparent border border-current/25 focus:border-[#B58A4B] focus:outline-none text-sm placeholder:opacity-45"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={compact ? 'modal-date' : 'section-date'}
            className="block text-[11px] tracking-[0.16em] uppercase font-medium opacity-75"
          >
            Data
          </label>
          <div className="relative">
            <input
              id={compact ? 'modal-date' : 'section-date'}
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3.5 py-3 bg-transparent border border-current/25 focus:border-[#B58A4B] focus:outline-none text-sm tabular-nums"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={compact ? 'modal-guests' : 'section-guests'}
            className="block text-[11px] tracking-[0.16em] uppercase font-medium opacity-75"
          >
            Convidados
          </label>
          <input
            id={compact ? 'modal-guests' : 'section-guests'}
            type="number"
            min={1}
            max={60}
            required
            value={partySize}
            onChange={(e) => setPartySize(e.target.value)}
            className="w-full px-3.5 py-3 bg-transparent border border-current/25 focus:border-[#B58A4B] focus:outline-none text-sm tabular-nums"
          />
        </div>
      </div>

      {/* Time slot chips */}
      <div className="space-y-2">
        <span className="block text-[11px] tracking-[0.16em] uppercase font-medium opacity-75">
          Horário Pretendido
        </span>
        <div className="flex flex-wrap gap-2">
          {TIME_SLOTS.map((slot) => {
            const active = timeSlot === slot;
            return (
              <button
                key={slot}
                type="button"
                onClick={() => setTimeSlot(slot)}
                className={`px-3.5 py-2 text-xs tabular-nums border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#B58A4B] text-[#171713] border-[#B58A4B] font-semibold'
                    : 'border-current/25 hover:border-[#B58A4B]'
                }`}
              >
                {slot}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor={compact ? 'modal-notes' : 'section-notes'}
          className="block text-[11px] tracking-[0.16em] uppercase font-medium opacity-75"
        >
          Observações ou Ocasião Especial (opcional)
        </label>
        <input
          id={compact ? 'modal-notes' : 'section-notes'}
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Aniversário, preferência de mesa, restrição alimentar..."
          className="w-full px-3.5 py-3 bg-transparent border border-current/25 focus:border-[#B58A4B] focus:outline-none text-sm placeholder:opacity-45"
        />
      </div>

      {errorMessage && (
        <p
          role="alert"
          className="text-xs font-medium text-[#9A3412] bg-[#9A3412]/10 border border-[#9A3412]/30 px-3.5 py-2.5"
        >
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#171713] text-[#E6D8BB] border border-[#B58A4B]/50 hover:bg-[#493022] text-xs font-semibold tracking-[0.16em] uppercase transition-colors cursor-pointer"
      >
        <Calendar className="w-4 h-4 text-[#B58A4B]" />
        <span>Solicitar Reserva via WhatsApp</span>
      </button>
    </form>
  );
}

export function ReservationsSection() {
  return (
    <section
      id="reservas"
      className="bg-[#E6D8BB] text-[#171713] py-24 sm:py-32 lg:py-36 border-t border-[#493022]/20"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left commercial proposition & private events */}
          <div className="lg:col-span-6 space-y-10">
            <EditorialReveal>
              <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#493022]">
                05. Experiência & Reservas
              </p>
              <h2
                className="mt-3 font-serif font-normal text-[#171713] leading-[1.04]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
              >
                Sua mesa reservada antes mesmo da primeira brasa.
              </h2>
              <p className="mt-4 text-base text-[#171713]/80 leading-relaxed max-w-lg">
                Recebemos desde encontros intimistas ao pé do balcão até comemorações e eventos corporativos em ala privativa, com curadoria personalizada de pratos e drinques.
              </p>
            </EditorialReveal>

            <EditorialRule className="bg-[#493022]/25" />

            {/* 4 occasion chapters in a crisp 2x2 typographic matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-8">
              {BRAND_CONFIG.occasions.map((occ) => (
                <EditorialReveal key={occ.id} className="space-y-1.5">
                  <span className="text-[11px] tracking-[0.16em] uppercase text-[#493022]/75 tabular-nums">
                    {occ.capacityRange}
                  </span>
                  <h3 className="font-serif text-2xl text-[#171713]">
                    {occ.label}
                  </h3>
                  <p className="text-sm text-[#171713]/75 leading-relaxed">
                    {occ.summary}
                  </p>
                </EditorialReveal>
              ))}
            </div>

            {/* Configurable demonstrative location & hours */}
            <div className="pt-6 border-t border-[#493022]/25 grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs text-[#171713]/80">
              <div className="space-y-1.5">
                <span className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[#493022] font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  Endereço Demonstrativo
                </span>
                <p className="font-medium text-sm text-[#171713]">
                  {BRAND_CONFIG.contact.addressLine}
                </p>
                <p>{BRAND_CONFIG.contact.neighborhoodCity}</p>
                <p className="text-[#493022]/80">{BRAND_CONFIG.contact.valetNote}</p>
              </div>

              <div className="space-y-1.5">
                <span className="block uppercase tracking-[0.16em] text-[#493022] font-semibold">
                  Horários da Casa
                </span>
                <ul className="space-y-1 tabular-nums">
                  {BRAND_CONFIG.hours.map((row) => (
                    <li key={row.days} className="flex justify-between gap-3">
                      <span className="opacity-75">{row.days}</span>
                      <span className="font-medium">{row.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right Concierge Form */}
          <div className="lg:col-span-6">
            <EditorialReveal delay={0.12}>
              <div className="p-6 sm:p-10 bg-[#DFCFAF] border border-[#493022]/25">
                <div className="mb-6 pb-4 border-b border-[#493022]/20 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[11px] tracking-[0.2em] uppercase text-[#493022]">
                      Atendimento Direto
                    </p>
                    <h3 className="font-serif text-3xl text-[#171713] mt-1">
                      Concierge de Reservas
                    </h3>
                  </div>
                  <span className="text-xs text-[#493022]/80 tabular-nums hidden sm:inline">
                    {BRAND_CONFIG.contact.whatsappDisplay}
                  </span>
                </div>

                <ReservationConciergeForm />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
