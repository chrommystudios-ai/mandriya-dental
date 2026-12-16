export type ServiceIconName =
  | 'stethoscope'
  | 'crown'
  | 'sparkles'
  | 'layers'
  | 'smile'
  | 'activity'
  | 'baby'
  | 'wand'
  | 'implant'
  | 'rehab'
  | 'shield'
  | 'heart'
  | 'braces'
  | 'aligners'
  | 'jaw'
  | 'smile-design'
  | 'laser';

export interface DentalService {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imagePosition?: string;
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
    image: '/Services/1.webp',
    imagePosition: 'object-[center_28%]',
    icon: 'stethoscope',
    accentColor: '#7CB342',
  },
  {
    id: 'ceramic-crowns-bridges',
    number: '02',
    title: 'Ceramic Crowns & Bridges',
    description:
      'Restore and protect damaged teeth with crowns, or replace missing teeth by bridging the gap between supporting teeth.',
    image: '/Services/2.webp',
    icon: 'crown',
    accentColor: '#689F38',
  },
  {
    id: 'composite-bonding',
    number: '03',
    title: 'Composite Bonding',
    description:
      'Tooth-coloured composite material to improve the appearance of teeth by addressing selected chips, shape irregularities and aesthetic concerns.',
    image: '/Services/3.webp',
    imagePosition: 'object-[center_62%]',
    icon: 'sparkles',
    accentColor: '#8BC34A',
  },
  {
    id: 'fixed-prosthodontics',
    number: '04',
    title: 'Fixed Prosthodontics',
    description:
      'Fixed prosthodontic solutions designed to restore dental function, structure and aesthetics.',
    image: '/Services/4.webp',
    icon: 'layers',
    accentColor: '#558B2F',
  },
  {
    id: 'bps-dentures',
    number: '05',
    title: 'BPS Dentures',
    description:
      'Modern denture solutions designed to restore oral function and help patients regain confidence in their smile.',
    image: '/Services/5.webp',
    icon: 'smile',
    accentColor: '#7CB342',
  },
  {
    id: 'root-canal-treatment',
    number: '06',
    title: 'Root Canal Treatment',
    description:
      'Treatment aimed at addressing infection or damage within a tooth while helping preserve the natural tooth.',
    image: '/Services/6.webp',
    icon: 'activity',
    accentColor: '#689F38',
  },
  {
    id: 'dental-care-for-children',
    number: '07',
    title: 'Dental Care for Children',
    description:
      'Gentle and patient-focused dental care for younger patients.',
    image: '/Services/7.webp',
    imagePosition: 'object-[center_22%]',
    icon: 'baby',
    accentColor: '#8BC34A',
  },
  {
    id: 'cosmetic-dentistry',
    number: '08',
    title: 'Cosmetic Dentistry',
    description:
      'Enhance the appearance of your smile with personalized aesthetic dental solutions.',
    image: '/Services/8.webp',
    imagePosition: 'object-[center_28%]',
    icon: 'wand',
    accentColor: '#7CB342',
  },
  {
    id: 'implant-dentistry',
    number: '09',
    title: 'Implant Dentistry',
    description:
      'Long-lasting dental implant solutions designed to replace missing teeth with natural-looking strength, stability and function.',
    image: '/Services/9.webp',
    icon: 'implant',
    accentColor: '#689F38',
  },
  {
    id: 'full-mouth-rehabilitation',
    number: '10',
    title: 'Full Mouth Rehabilitation',
    description:
      'Comprehensive, individualized restorative and prosthodontic care to rebuild full oral health, bite harmony and function.',
    image: '/Services/10.webp',
    icon: 'rehab',
    accentColor: '#8BC34A',
  },
  {
    id: 'general-dentistry',
    number: '11',
    title: 'General Dentistry',
    description:
      'Routine dental check-ups, cleanings, fillings and preventive care to keep your teeth and gums healthy every day.',
    image: '/Services/11.webp',
    icon: 'shield',
    accentColor: '#558B2F',
  },
  {
    id: 'geriatric-dentistry',
    number: '12',
    title: 'Geriatric Dentistry',
    description:
      'Gentle, specialized dental care tailored to the oral-health, comfort and restorative needs of older adults.',
    image: '/Services/12.webp',
    imagePosition: 'object-[center_22%]',
    icon: 'heart',
    accentColor: '#7CB342',
  },
  {
    id: 'orthodontic-treatments',
    number: '13',
    title: 'Orthodontic Treatments',
    description:
      'Braces and alignment therapies planned to gently guide teeth and jaws into healthier, well-balanced positions.',
    image: '/Services/13.webp',
    icon: 'braces',
    accentColor: '#689F38',
  },
  {
    id: 'clear-aligners',
    number: '14',
    title: 'Clear Aligners',
    description:
      'Discreet, custom-fitted removable aligners designed to gradually straighten teeth with everyday comfort and convenience.',
    image: '/Services/14.webp',
    icon: 'aligners',
    accentColor: '#8BC34A',
  },
  {
    id: 'tmj-disorders',
    number: '15',
    title: 'TMJ Disorders',
    description:
      'Focused diagnosis and conservative management for jaw joint pain, clicking, bite tension and temporomandibular discomfort.',
    image: '/Services/15.webp',
    icon: 'jaw',
    accentColor: '#558B2F',
  },
  {
    id: 'smile-designing',
    number: '16',
    title: 'Smile Designing',
    description:
      'Thoughtfully planned aesthetic treatments tailored to your facial harmony to refine tooth shape, shade and smile balance.',
    image: '/Services/16.webp',
    icon: 'smile-design',
    accentColor: '#7CB342',
  },
  {
    id: 'laser-dentistry',
    number: '17',
    title: 'Laser Dentistry',
    description:
      'Minimally invasive dental laser procedures supporting precision soft-tissue care, reduced discomfort and smoother healing.',
    image: '/Services/17.webp',
    icon: 'laser',
    accentColor: '#689F38',
  },
];
