/**
 * Configuração centralizada da marca Casa Boêmia.
 * Todos os dados comerciais abaixo são demonstrativos e podem ser editados
 * diretamente neste arquivo sem alterar componentes de interface.
 */

export interface BrandHoursItem {
  days: string;
  hours: string;
}

export interface ReservationOccasion {
  id: 'mesa' | 'balcao' | 'comemoracao' | 'privado';
  label: string;
  capacityRange: string;
  summary: string;
}

export const BRAND_CONFIG = {
  isDemonstrativeData: true,
  brandName: 'Casa Boêmia',
  shortDescriptor: 'Butecaria Brasileira Contemporânea',
  slogan: 'O espírito do boteco. A elegância de uma experiência extraordinária.',
  heroImage: '/src/assets/images/hero_butecaria_bar_1796168782084.jpg',
  heroLocationLabel: 'Jardins · São Paulo',
  heroSeasonLabel: 'Carta de Primavera & Brasa',

  contact: {
    // Substitua pelo número oficial no formato DDI + DDD + Número (somente dígitos)
    whatsappNumber: '5511999990000',
    whatsappDisplay: '+55 (11) 99999-0000',
    conciergeEmail: 'reservas@casaboemia.exemplo.br',
    instagramHandle: '@casaboemia.sp',
    addressLine: 'Alameda Exemplo dos Jardins, 412',
    neighborhoodCity: 'Jardim Paulista · São Paulo, SP',
    valetNote: 'Serviço de manobrista à porta a partir das 18h',
    demonstrativeNotice:
      'Endereço, telefone e valores exibidos são dados demonstrativos configuráveis em src/config/brand.ts.',
  },

  hours: [
    { days: 'Terça a Quinta', hours: '18h00 — 00h30' },
    { days: 'Sexta e Sábado', hours: '18h00 — 02h00' },
    { days: 'Domingo', hours: '13h00 — 21h00' },
    { days: 'Segunda-feira', hours: 'Fechado para curadoria e preparo' },
  ] satisfies BrandHoursItem[],

  occasions: [
    {
      id: 'mesa',
      label: 'Mesa no Salão',
      capacityRange: '2 a 6 convidados',
      summary: 'Banquetas em couro conhaque, luz âmbar e serviço de salão completo.',
    },
    {
      id: 'balcao',
      label: 'Balcão de Coquetelaria',
      capacityRange: '1 a 4 convidados',
      summary: 'Assentos em travertino frente à brigada de bar e torneiras em latão.',
    },
    {
      id: 'comemoracao',
      label: 'Encontros & Comemorações',
      capacityRange: '6 a 14 convidados',
      summary: 'Mesa longa sob encomenda com menu compartilhado e carta de alambique.',
    },
    {
      id: 'privado',
      label: 'Eventos Privados',
      capacityRange: '18 a 48 convidados',
      summary: 'Reserva exclusiva da ala jacarandá ou fechamento integral da casa.',
    },
  ] satisfies ReservationOccasion[],
};

export function formatCurrencyBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function buildWhatsAppReservationUrl(message: string): string {
  const cleanNumber = BRAND_CONFIG.contact.whatsappNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}
