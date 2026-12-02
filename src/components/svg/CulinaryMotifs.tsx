import { CulinaryMotifType } from '../../data/gastronomy';
import { GlasswareType } from '../../data/cocktails';

export function CulinaryMotifIcon({
  motif,
  className = 'w-7 h-7',
}: {
  motif: CulinaryMotifType;
  className?: string;
}) {
  switch (motif) {
    case 'stoneware':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="17" rx="12" ry="5" stroke="currentColor" strokeWidth="1" />
          <path d="M7 18.5C8.5 23 12 24.5 16 24.5C20 24.5 23.5 23 25 18.5" stroke="currentColor" strokeWidth="1" />
          <circle cx="16" cy="16.5" r="2.2" stroke="currentColor" strokeWidth="0.85" />
        </svg>
      );
    case 'ember':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M6 23H26M9 20H23" stroke="currentColor" strokeWidth="1" />
          <path
            d="M16 7C16 11 19 12.5 19 15.5C19 17.5 17.6 19 16 19C14.4 19 13 17.5 13 15.5C13 13 15 11.5 16 7Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <path d="M11 15C11 13.5 12 12.5 12.5 11.5" stroke="currentColor" strokeWidth="0.85" />
        </svg>
      );
    case 'skewer':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <line x1="6" y1="26" x2="26" y2="6" stroke="currentColor" strokeWidth="1" />
          <rect x="10.5" y="15.5" width="5" height="5" transform="rotate(-45 10.5 15.5)" stroke="currentColor" strokeWidth="1" />
          <rect x="16.5" y="9.5" width="5" height="5" transform="rotate(-45 16.5 9.5)" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'platter':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="10" width="24" height="12" rx="6" stroke="currentColor" strokeWidth="1" />
          <rect x="7" y="12.5" width="18" height="7" rx="3.5" stroke="currentColor" strokeWidth="0.75" />
          <circle cx="16" cy="16" r="1.5" stroke="currentColor" strokeWidth="0.85" />
        </svg>
      );
    case 'dessert':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M7 22H25" stroke="currentColor" strokeWidth="1" />
          <path d="M10 22L12 13H20L22 22" stroke="currentColor" strokeWidth="1" />
          <path d="M12 13C12 11 14 10 16 10C18 10 20 11 20 13" stroke="currentColor" strokeWidth="0.85" />
          <circle cx="16" cy="8.5" r="1.2" stroke="currentColor" strokeWidth="0.85" />
        </svg>
      );
  }
}

export function GlasswareSilhouette({
  glassware,
  className = 'w-7 h-7',
}: {
  glassware: GlasswareType;
  className?: string;
}) {
  switch (glassware) {
    case 'rocks':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M8 9H24L22.5 25H9.5L8 9Z" stroke="currentColor" strokeWidth="1" />
          <line x1="9.2" y1="21.5" x2="22.8" y2="21.5" stroke="currentColor" strokeWidth="0.75" />
          <rect x="13" y="12" width="6" height="6" stroke="currentColor" strokeWidth="0.75" />
        </svg>
      );
    case 'coupe':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M7 9H25C25 14 21 17 16 17C11 17 7 14 7 9Z" stroke="currentColor" strokeWidth="1" />
          <line x1="16" y1="17" x2="16" y2="26" stroke="currentColor" strokeWidth="1" />
          <line x1="11" y1="26" x2="21" y2="26" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
    case 'highball':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path d="M11 6H21L20 26H12L11 6Z" stroke="currentColor" strokeWidth="1" />
          <line x1="11.5" y1="12" x2="20.5" y2="12" stroke="currentColor" strokeWidth="0.75" />
          <line x1="16" y1="8" x2="16" y2="23" stroke="currentColor" strokeWidth="0.7" strokeDasharray="2 2" />
        </svg>
      );
    case 'tulipa':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 7H21C21.5 11.5 22 16 19.5 19C18 20.8 14 20.8 12.5 19C10 16 10.5 11.5 11 7Z"
            stroke="currentColor"
            strokeWidth="1"
          />
          <line x1="16" y1="20.5" x2="16" y2="26" stroke="currentColor" strokeWidth="1" />
          <line x1="11.5" y1="26" x2="20.5" y2="26" stroke="currentColor" strokeWidth="1" />
        </svg>
      );
  }
}

export function ArchitecturalBlueprintSvg({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 280 96" fill="none" className={className} aria-hidden="true">
      {/* Subtle architectural elevation of the circular bar counter & pendant lights */}
      <line x1="12" y1="82" x2="268" y2="82" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1" />
      <path d="M56 82V52H224V82" stroke="currentColor" strokeWidth="1" />
      <line x1="48" y1="52" x2="232" y2="52" stroke="currentColor" strokeWidth="1.25" />
      <path d="M118 52V37C118 33 122 31 126 31H134" stroke="currentColor" strokeWidth="1" />
      <path d="M162 52V37C162 33 158 31 154 31H146" stroke="currentColor" strokeWidth="1" />
      <line x1="88" y1="8" x2="88" y2="22" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.8" />
      <circle cx="88" cy="25" r="3.5" stroke="currentColor" strokeWidth="0.9" />
      <line x1="140" y1="8" x2="140" y2="18" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.8" />
      <circle cx="140" cy="21" r="3.5" stroke="currentColor" strokeWidth="0.9" />
      <line x1="192" y1="8" x2="192" y2="22" stroke="currentColor" strokeOpacity="0.6" strokeWidth="0.8" />
      <circle cx="192" cy="25" r="3.5" stroke="currentColor" strokeWidth="0.9" />
    </svg>
  );
}
