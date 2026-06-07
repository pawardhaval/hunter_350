import dapperGrey from '../assets/dapper-grey.png';
import dapperWhite from '../assets/dapper-white.png';
import rebelBlue from '../assets/rebel-blue.png';
import rebelRed from '../assets/rebel-red.png';

export const bikeColors = [
  {
    id: 'blue',
    name: 'Rebel Blue',
    hex: '#1e3a8a',
    image: rebelBlue,
    themeColor: 'text-[#1e3a8a]',
    bgClass: 'bg-[#1e3a8a]',
  },
  {
    id: 'red',
    name: 'Rebel Red',
    hex: '#991b1b',
    image: rebelRed,
    themeColor: 'text-[#991b1b]',
    bgClass: 'bg-[#991b1b]',
  },
  {
    id: 'white',
    name: 'Dapper White',
    hex: '#f3f4f6',
    image: dapperWhite,
    themeColor: 'text-[#f3f4f6]',
    bgClass: 'bg-[#f3f4f6]',
  },
  {
    id: 'grey',
    name: 'Dapper Grey',
    hex: '#4b5563',
    image: dapperGrey,
    themeColor: 'text-primary',
    bgClass: 'bg-[#4b5563]',
  },
];

export const bikeFeatures = [
  {
    title: '349cc J-Series Engine',
    description: 'The soul of the Hunter. Refined, torquey, and ready for every green light.',
    icon: 'Cpu',
  },
  {
    title: 'Lightweight Chassis',
    description: 'Agile frame geometry designed for effortless flicking through dense city traffic.',
    icon: 'Compass',
  },
  {
    title: 'Comfortable Ergonomics',
    description: 'Upright riding stance combined with a low seat height (800mm) for absolute command.',
    icon: 'Maximize',
  },
  {
    title: 'Dual Channel ABS',
    description: 'Braking confidence in any condition. Dual channel safety that lets you ride bolder.',
    icon: 'ShieldCheck',
  },
  {
    title: 'Digital-Analog Console',
    description: 'A retro-inspired speedometer featuring digital odometer, fuel level, and gear indicator.',
    icon: 'Gauge',
  },
  {
    title: 'Excellent Fuel Efficiency',
    description: 'Ride longer, commute further. Optimized engine tuning delivering a clean 36+ km/l.',
    icon: 'Fuel',
  },
];

export const technicalSpecs = [
  { label: 'Displacement', value: 349.34, unit: 'cc' },
  { label: 'Max Power', value: 20.2, unit: 'BHP' },
  { label: 'Max Torque', value: 27.0, unit: 'Nm' },
  { label: 'Transmission', value: 5, unit: '-Speed' },
  { label: 'Fuel Tank', value: 13, unit: 'Litres' },
  { label: 'Seat Height', value: 800, unit: 'mm' },
  { label: 'Kerb Weight', value: 181, unit: 'kg' },
];

export const testimonialsData = [
  {
    name: 'Marcus Chen',
    location: 'Daily Commuter, London',
    rating: 5,
    text: 'The Hunter 350 is surprisingly flickable. It is the perfect size for weaving through rush hour traffic without breaking a sweat.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
  },
  {
    name: 'Elena Rodriguez',
    location: 'Urban Explorer, Madrid',
    rating: 5,
    text: 'That J-series engine has such a soul. The thump is there, but it is refined. It is not just a bike; it is a statement piece.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
  },
  {
    name: 'Jameson Thorne',
    location: 'Motorcycle Enthusiast, NYC',
    rating: 5,
    text: 'Coming from a heavier cruiser, the lightness here is a revelation. I feel much more connected to the city street and grid.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
  },
  {
    name: 'Sarah Jenkins',
    location: 'Weekend Rider, Melbourne',
    rating: 5,
    text: 'I fell in love with the Rebel Red variant. The styling gets compliments wherever I park, and it cruises beautifully on highways.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150',
  },
];
