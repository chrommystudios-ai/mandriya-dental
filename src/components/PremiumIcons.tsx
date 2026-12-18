import React from 'react';
import type { ServiceIconName } from '../data/services';

interface IconProps {
  className?: string;
}

/**
 * Bespoke luxury-clinic iconography with a consistent 1.55px stroke weight
 * and subtle duotone surface tint for Mandriya Dental.
 */

export const IconArrowUpRight: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.85}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M7 17L17 7" />
    <path d="M8.5 7H17V15.5" />
  </svg>
);

export const IconCalendar: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" fill="currentColor" fillOpacity="0.1" />
    <path d="M8 3.2V6.5M16 3.2V6.5M3.5 9.8H20.5" />
    <path d="M8.5 14.2H11.5M14.5 14.2H15.5" />
  </svg>
);

export const IconWhatsApp: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 3.2A8.8 8.8 0 0 0 4.4 16.4L3.4 20.6L7.7 19.6A8.8 8.8 0 1 0 12 3.2Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path d="M9.4 8.9C9.1 8.9 8.7 9.2 8.6 9.6C8.3 10.4 8.8 11.8 10.2 13.2C11.6 14.6 13 15.1 13.8 14.8C14.2 14.7 14.5 14.3 14.5 14L13.3 13.1C13.1 12.9 12.8 13 12.6 13.2L12.3 13.5C11.6 13.2 10.9 12.5 10.6 11.8L10.9 11.5C11.1 11.3 11.2 11 11 10.8L10.1 9.6C9.9 9.2 9.7 8.9 9.4 8.9Z" />
  </svg>
);

export const IconPhone: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M6.4 4.2H9.2L10.6 7.8L8.8 9.2C9.8 11.3 11.5 13 13.6 14L15 12.2L18.6 13.6V16.4C18.6 17.6 17.6 18.6 16.4 18.6C10.1 18.2 5.8 13.9 5.4 7.6C5.4 6.4 5.2 4.2 6.4 4.2Z"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <path d="M14.5 5.2A4.5 4.5 0 0 1 18.8 9.5" />
    <path d="M14.5 8A1.8 1.8 0 0 1 16.2 9.7" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 21C12 21 18.5 15.2 18.5 10.2C18.5 6.6 15.6 3.7 12 3.7C8.4 3.7 5.5 6.6 5.5 10.2C5.5 15.2 12 21 12 21Z"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <circle cx="12" cy="10.2" r="2.6" />
  </svg>
);

export const IconDirections: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.8" fill="currentColor" fillOpacity="0.1" />
    <path d="M15.4 8.6L13.3 13.8L8.6 15.4L10.7 10.2L15.4 8.6Z" fill="currentColor" fillOpacity="0.22" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="8.8" fill="currentColor" fillOpacity="0.1" />
    <path d="M12 7.5V12L15.2 13.8" />
  </svg>
);

export const IconInstagram: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.65}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="currentColor" fillOpacity="0.12" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconStar: React.FC<IconProps> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2.8L14.76 8.39L20.93 9.29L16.46 13.64L17.52 19.79L12 16.88L6.48 19.79L7.54 13.64L3.07 9.29L9.24 8.39L12 2.8Z" />
  </svg>
);

/**
 * Domain-specific luxury dental service icons on a unified 28x28 optical grid.
 */
export const ServiceIcon: React.FC<{ name: ServiceIconName; className?: string }> = ({
  name,
  className = 'h-7 w-7',
}) => {
  const baseProps = {
    viewBox: '0 0 28 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.55,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className,
    'aria-hidden': true,
  };

  switch (name) {
    case 'stethoscope':
      // Dental mouth mirror & diagnostic probe
      return (
        <svg {...baseProps}>
          <circle cx="18.2" cy="9.2" r="4.6" fill="currentColor" fillOpacity="0.14" />
          <path d="M16.6 7.8C17.2 7.2 18.2 7 19.1 7.3" />
          <path d="M14.8 12.6L6.4 21" />
          <path d="M8.5 7.2L6.2 9.5L8.6 13.4" />
          <path d="M5.2 14.5L7.6 12.1" />
        </svg>
      );

    case 'crown':
      // Anatomical ceramic crown with margin collar
      return (
        <svg {...baseProps}>
          <path
            d="M7.5 11.2C7.3 7.6 9.4 5.5 11.8 5.5C12.9 5.5 13.5 6.3 14 6.3C14.5 6.3 15.1 5.5 16.2 5.5C18.6 5.5 20.7 7.6 20.5 11.2C20.3 14 19.1 16.3 18.7 18.6H9.3C8.9 16.3 7.7 14 7.5 11.2Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M8.4 21.8H19.6" />
          <path d="M10.8 9.2C11.6 10.1 12.7 10.5 14 10.5C15.3 10.5 16.4 10.1 17.2 9.2" />
        </svg>
      );

    case 'sparkles':
      // Composite bonding — sculpted tooth restoration contour & surface sheen
      return (
        <svg {...baseProps}>
          <path
            d="M9.6 5.5C6.8 5.5 5.2 8 5.4 11.4C5.7 14.6 7.2 17.2 8.2 20.8C8.6 22.3 9.4 23 10.3 23C11.4 23 11.9 20.6 12.6 18.2C13 16.9 15 16.9 15.4 18.2C16.1 20.6 16.6 23 17.7 23C18.6 23 19.4 22.3 19.8 20.8C20.8 17.2 22.3 14.6 22.6 11.4C22.8 8 21.2 5.5 18.4 5.5C16.6 5.5 15.4 6.7 14 6.7C12.6 6.7 11.4 5.5 9.6 5.5Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M15.6 8.8C17.4 9.1 18.6 10.4 18.8 12.4" />
          <path d="M9.2 9.8V12.2M8 11H10.4" />
        </svg>
      );

    case 'layers':
      // Fixed prosthodontics — 3-unit bridge arch
      return (
        <svg {...baseProps}>
          <path
            d="M5 10.5C5 8.1 6.5 6.8 8.3 6.8C9.8 6.8 10.7 8 10.7 10.5V17.8H5.8L5 10.5Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path
            d="M11.3 9.4C11.3 7.4 12.5 6.2 14 6.2C15.5 6.2 16.7 7.4 16.7 9.4V15.4H11.3V9.4Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
          <path
            d="M17.3 10.5C17.3 8 18.2 6.8 19.7 6.8C21.5 6.8 23 8.1 23 10.5L22.2 17.8H17.3V10.5Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M4.5 21.2H23.5" />
        </svg>
      );

    case 'smile':
      // BPS dentures — balanced dental arch & harmonic smile contour
      return (
        <svg {...baseProps}>
          <path
            d="M5.2 11.2C7.4 8.2 10.5 6.8 14 6.8C17.5 6.8 20.6 8.2 22.8 11.2C21.8 15.8 18.4 19.5 14 19.5C9.6 19.5 6.2 15.8 5.2 11.2Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M6.8 12.6C9.1 14 11.5 14.6 14 14.6C16.5 14.6 18.9 14 21.2 12.6" />
          <path d="M11 9.5V14.2M14 9V14.6M17 9.5V14.2" />
        </svg>
      );

    case 'activity':
      // Root canal treatment — anatomical tooth with internal pulp chamber & root canals
      return (
        <svg {...baseProps}>
          <path
            d="M9.6 5C6.8 5 5.2 7.5 5.4 11C5.7 14.4 7.2 17.2 8.2 21C8.6 22.5 9.4 23.2 10.3 23.2C11.4 23.2 11.9 20.8 12.6 18.3C13 17 15 17 15.4 18.3C16.1 20.8 16.6 23.2 17.7 23.2C18.6 23.2 19.4 22.5 19.8 21C20.8 17.2 22.3 14.4 22.6 11C22.8 7.5 21.2 5 18.4 5C16.6 5 15.4 6.2 14 6.2C12.6 6.2 11.4 5 9.6 5Z"
            fill="currentColor"
            fillOpacity="0.1"
          />
          <path d="M10.2 20.2C10.4 16.8 11.1 13.8 12.5 11.8C13.3 10.7 14.7 10.7 15.5 11.8C16.9 13.8 17.6 16.8 17.8 20.2" />
          <circle cx="14" cy="11.2" r="1.4" fill="currentColor" fillOpacity="0.3" />
        </svg>
      );

    case 'baby':
      // Pediatric dentistry — gentle primary tooth paired with botanical sprout
      return (
        <svg {...baseProps}>
          <path
            d="M9.2 8.5C6.8 8.5 5.5 10.5 5.7 13.4C5.9 16 7.1 18.2 8 21.1C8.3 22.3 9 23 9.8 23C10.7 23 11.1 21 11.7 19.1C12.1 18 13.7 18 14.1 19.1C14.7 21 15.1 23 16 23C16.8 23 17.5 22.3 17.8 21.1C18.7 18.2 19.9 16 20.1 13.4C20.3 10.5 19 8.5 16.6 8.5C15.1 8.5 14 9.5 12.9 9.5C11.8 9.5 10.7 8.5 9.2 8.5Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path
            d="M17.8 8.5C17.8 5.8 19.8 4.4 22.5 4.4C22.5 7.1 20.8 8.7 17.8 8.5Z"
            fill="currentColor"
            fillOpacity="0.2"
          />
        </svg>
      );

    case 'wand':
      // Cosmetic dentistry — sculpted porcelain veneer facet & aesthetic bevel
      return (
        <svg {...baseProps}>
          <path
            d="M8.5 6.2C8.5 5.4 9.1 4.8 9.9 4.8H18.1C18.9 4.8 19.5 5.4 19.5 6.2V14.4C19.5 19.1 17 22.6 14 22.6C11 22.6 8.5 19.1 8.5 14.4V6.2Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M11.8 8.2V14.2C11.8 16.5 12.7 18.4 14 19.3" />
          <path d="M5.4 9.6L6.6 8.4M21.4 8.4L22.6 9.6M14 2.8V3.4" />
        </svg>
      );

    case 'implant':
      // Dental implant — crown resting on threaded titanium fixture
      return (
        <svg {...baseProps}>
          <path
            d="M8.5 9.6C8.3 6.8 10 5 12 5C12.9 5 13.5 5.7 14 5.7C14.5 5.7 15.1 5 16 5C18 5 19.7 6.8 19.5 9.6C19.4 11.4 18.6 12.6 17.8 13.5H10.2C9.4 12.6 8.6 11.4 8.5 9.6Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M11 13.5H17L16 22.4C15.9 23.1 15.1 23.6 14 23.6C12.9 23.6 12.1 23.1 12 22.4L11 13.5Z" />
          <path d="M11.3 16.2H16.7M11.6 18.8H16.4M12 21.2H16" />
        </svg>
      );

    case 'rehab':
      // Full mouth rehabilitation — balanced upper and lower arches
      return (
        <svg {...baseProps}>
          <path
            d="M5.5 12.2C6.8 7.8 10.1 5.6 14 5.6C17.9 5.6 21.2 7.8 22.5 12.2"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path
            d="M5.5 15.8C6.8 20.2 10.1 22.4 14 22.4C17.9 22.4 21.2 20.2 22.5 15.8"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M6.8 14H21.2" />
          <path d="M10.5 7.4V11.8M14 6.6V11.8M17.5 7.4V11.8" />
          <path d="M10.5 16.2V20.6M14 16.2V21.4M17.5 16.2V20.6" />
        </svg>
      );

    case 'shield':
      // General & preventive dentistry — protective enamel shield with check
      return (
        <svg {...baseProps}>
          <path
            d="M14 4.2L21.5 7.4V13.4C21.5 18.2 18.3 21.8 14 23.6C9.7 21.8 6.5 18.2 6.5 13.4V7.4L14 4.2Z"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <path d="M10.6 14L12.9 16.3L17.6 11.4" />
        </svg>
      );

    case 'heart':
      // Geriatric dentistry — gentle supportive care heart contour
      return (
        <svg {...baseProps}>
          <path
            d="M14 22.4C14 22.4 6 17.4 6 11.3C6 8.3 8.3 6.2 10.9 6.2C12.5 6.2 13.5 7.1 14 8.1C14.5 7.1 15.5 6.2 17.1 6.2C19.7 6.2 22 8.3 22 11.3C22 17.4 14 22.4 14 22.4Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M11.6 13.6H16.4M14 11.2V16" />
        </svg>
      );

    case 'braces':
      // Orthodontic treatments — archwire with aligned brackets
      return (
        <svg {...baseProps}>
          <path d="M4.5 14C7.4 15.4 10.6 16 14 16C17.4 16 20.6 15.4 23.5 14" />
          <rect x="6.5" y="10.8" width="4" height="6.4" rx="1" fill="currentColor" fillOpacity="0.14" />
          <rect x="12" y="11.2" width="4" height="6.8" rx="1" fill="currentColor" fillOpacity="0.2" />
          <rect x="17.5" y="10.8" width="4" height="6.4" rx="1" fill="currentColor" fillOpacity="0.14" />
        </svg>
      );

    case 'aligners':
      // Clear aligners — smooth translucent curved tray contour
      return (
        <svg {...baseProps}>
          <path
            d="M5.5 16.2C5.5 10.5 9.2 6.8 14 6.8C18.8 6.8 22.5 10.5 22.5 16.2C22.5 18.6 21.1 20.2 19.2 20.2C17.8 20.2 17.1 19.2 16.8 17.6C16.4 15.1 15.4 13.8 14 13.8C12.6 13.8 11.6 15.1 11.2 17.6C10.9 19.2 10.2 20.2 8.8 20.2C6.9 20.2 5.5 18.6 5.5 16.2Z"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M9.6 10.4C10.9 9.5 12.4 9.1 14 9.1C15.6 9.1 17.1 9.5 18.4 10.4" />
        </svg>
      );

    case 'jaw':
      // TMJ disorders — temporomandibular joint & calm motion arc
      return (
        <svg {...baseProps}>
          <circle cx="10.5" cy="9.5" r="3" fill="currentColor" fillOpacity="0.16" />
          <path d="M10.5 12.5V16.8C10.5 19.5 12.6 21.4 15.5 21.4H21.2" />
          <path d="M16 7.4C18.6 8.3 20.4 10.7 20.4 13.6" />
          <path d="M15.4 10.4C16.7 11 17.6 12.2 17.6 13.6" />
        </svg>
      );

    case 'smile-design':
      // Smile designing — balanced proportional smile frame
      return (
        <svg {...baseProps}>
          <path d="M5.5 9V6.8C5.5 6.1 6.1 5.5 6.8 5.5H9M19 5.5H21.2C21.9 5.5 22.5 6.1 22.5 6.8V9" />
          <path d="M5.5 19V21.2C5.5 21.9 6.1 22.5 6.8 22.5H9M19 22.5H21.2C21.9 22.5 22.5 21.9 22.5 21.2V19" />
          <path
            d="M8.5 13.2C9.8 16.2 11.7 17.6 14 17.6C16.3 17.6 18.2 16.2 19.5 13.2"
            fill="currentColor"
            fillOpacity="0.14"
          />
          <path d="M14 9.2V10.6M13.3 9.9H14.7" />
        </svg>
      );

    case 'laser':
      // Laser dentistry — precision optical beam & focal spark
      return (
        <svg {...baseProps}>
          <path d="M5.5 6.5L15.2 16.2" />
          <path
            d="M15.2 16.2L19.8 20.8"
            strokeDasharray="1.8 2.4"
          />
          <circle cx="15.2" cy="16.2" r="2.6" fill="currentColor" fillOpacity="0.18" />
          <path d="M15.2 10.8V12.2M15.2 20.2V21.6M9.8 16.2H11.2M19.2 16.2H20.6" />
        </svg>
      );
  }
};
