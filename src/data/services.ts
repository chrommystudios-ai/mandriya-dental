export type ServiceIconName =
  | 'stethoscope'
  | 'crown'
  | 'sparkles'
  | 'layers'
  | 'smile'
  | 'activity'
  | 'baby'
  | 'wand';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  description: string;
  icon: ServiceIconName;
  accentColor: string;
}

export const SERVICES: DentalService[] = [
  {
    id: 'dental-consultation',
    number: '01',
    title: 'Dental Consultation',
    description:
      'Comprehensive dental consultation and assessment for your oral-health concerns.',
    icon: 'stethoscope',
    accentColor: '#616161',
  },
  {
    id: 'ceramic-crowns-bridges',
    number: '02',
    title: 'Ceramic Crowns & Bridges',
    description:
      'Restore and protect damaged teeth with crowns, or replace missing teeth by bridging the gap between supporting teeth.',
    icon: 'crown',
    accentColor: '#4B4B4B',
  },
  {
    id: 'composite-bonding',
    number: '03',
    title: 'Composite Bonding',
    description:
      'Tooth-coloured composite material to improve the appearance of teeth by addressing selected chips, shape irregularities and aesthetic concerns.',
    icon: 'sparkles',
    accentColor: '#757575',
  },
  {
    id: 'fixed-prosthodontics',
    number: '04',
    title: 'Fixed Prosthodontics',
    description:
      'Fixed prosthodontic solutions designed to restore dental function, structure and aesthetics.',
    icon: 'layers',
    accentColor: '#424242',
  },
  {
    id: 'bps-dentures',
    number: '05',
    title: 'BPS Dentures',
    description:
      'Modern denture solutions designed to restore oral function and help patients regain confidence in their smile.',
    icon: 'smile',
    accentColor: '#616161',
  },
  {
    id: 'root-canal-treatment',
    number: '06',
    title: 'Root Canal Treatment',
    description:
      'Treatment aimed at addressing infection or damage within a tooth while helping preserve the natural tooth.',
    icon: 'activity',
    accentColor: '#4B4B4B',
  },
  {
    id: 'dental-care-for-children',
    number: '07',
    title: 'Dental Care for Children',
    description:
      'Gentle and patient-focused dental care for younger patients.',
    icon: 'baby',
    accentColor: '#757575',
  },
  {
    id: 'cosmetic-dentistry',
    number: '08',
    title: 'Cosmetic Dentistry',
    description:
      'Enhance the appearance of your smile with personalized aesthetic dental solutions.',
    icon: 'wand',
    accentColor: '#616161',
  },
];
