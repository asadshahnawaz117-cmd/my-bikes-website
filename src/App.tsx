/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bike, Zap, Shield, Compass, Search, SlidersHorizontal, ArrowRight, 
  CheckCircle2, Star, Calculator, Calendar, MapPin, Phone, Mail, 
  ChevronRight, X, Play, RefreshCw, Award, Heart, Cpu, Activity, Info, Eye, LogIn, User, Send, EyeOff, Power
} from 'lucide-react';

interface Motorcycle {
  id: string;
  name: string;
  brand: string;
  category: 'Superbike' | 'Cruiser' | 'Adventure' | 'Naked' | 'Classic' | 'Electric' | 'Custom';
  price: number;
  cc: number;
  hp: number;
  torque: string;
  topSpeed: string;
  weight: string;
  image: string;
  tagline: string;
  description: string;
  features: string[];
}

const MOTORCYCLES: Motorcycle[] = [
  {
    id: 'bike-1',
    name: 'Panigale V4R Track Edition',
    brand: 'Ducati',
    category: 'Superbike',
    price: 34995,
    cc: 998,
    hp: 218,
    torque: '112 Nm',
    topSpeed: '310 km/h',
    weight: '193 kg',
    image: '/assets/aistudio/images__6__296cb8a1.jpg',
    tagline: 'Born on the Track, Unleashed on the Street',
    description: 'The epitome of Italian engineering excellence with MotoGP-derived aerodynamics.',
    features: ['Dry Clutch', 'Öhlins Smart EC 2.0', 'Bi-plane Wings', 'Ducati Traction Control']
  },
  {
    id: 'bike-2',
    name: 'R 1250 GS Adventure',
    brand: 'BMW',
    category: 'Adventure',
    price: 21995,
    cc: 1254,
    hp: 136,
    torque: '143 Nm',
    topSpeed: '200+ km/h',
    weight: '268 kg',
    image: '/assets/aistudio/images__3__992e438c.jpg',
    tagline: 'Conquer Every Horizon and Wilderness',
    description: 'The undisputed king of adventure touring with BMW ShiftCam technology.',
    features: ['ShiftCam Boxer Engine', 'Dynamic ESA', '30L Aluminum Tank', 'TFT Display']
  },
  {
    id: 'bike-3',
    name: 'Fat Boy 114 Cruiser',
    brand: 'Harley-Davidson',
    category: 'Cruiser',
    price: 20999,
    cc: 1868,
    hp: 94,
    torque: '155 Nm',
    topSpeed: '175 km/h',
    weight: '317 kg',
    image: '/assets/aistudio/images__10__85909cf2.jpg',
    tagline: 'Massive Stance, Timeless American Muscle',
    description: 'An icon that commands attention with solid Lakester wheels and V-Twin power.',
    features: ['Milwaukee-Eight 114', 'Solid Disc Wheels', 'High-Performance Suspension', 'LED Lighting']
  },
  {
    id: 'bike-4',
    name: 'Ninja H2 Carbon Hypersport',
    brand: 'Kawasaki',
    category: 'Superbike',
    price: 32500,
    cc: 998,
    hp: 228,
    torque: '141.7 Nm',
    topSpeed: '337 km/h',
    weight: '238 kg',
    image: '/assets/aistudio/images__11__40463488.jpg',
    tagline: 'Supercharged Hypersport Dominance',
    description: 'Powered by an in-house designed supercharger delivering breathtaking acceleration.',
    features: ['Supercharger', 'Brembo Stylema', 'KQS Quick Shifter', 'Öhlins TTX36']
  },
  {
    id: 'bike-5',
    name: 'MT-10 SP Hyper Naked',
    brand: 'Yamaha',
    category: 'Naked',
    price: 17199,
    cc: 998,
    hp: 164,
    torque: '112 Nm',
    topSpeed: '250 km/h',
    weight: '214 kg',
    image: '/assets/aistudio/images_c6ed98a0.jpg',
    tagline: 'The Master of Torque in Hyper Naked Form',
    description: 'Crossplane crankshaft engine tuned for intense low-to-mid range torque.',
    features: ['CP4 Engine', 'Öhlins Suspension', '6-Axis IMU', 'Titanium Exhaust']
  },
  {
    id: 'bike-6',
    name: 'Bonneville Speed Twin 1200',
    brand: 'Triumph',
    category: 'Classic',
    price: 15195,
    cc: 1200,
    hp: 100,
    torque: '112 Nm',
    topSpeed: '210 km/h',
    weight: '216 kg',
    image: '/assets/aistudio/images__2__1ba3f400.jpg',
    tagline: 'Timeless British Heritage Meets Modern Thrills',
    description: 'A custom classic icon loaded with modern performance and agile roadster handling.',
    features: ['1200cc Engine', 'Brembo Calipers', 'Riding Modes', 'Brushed Aluminium']
  },
  {
    id: 'bike-7',
    name: '1290 Super Duke R Beast',
    brand: 'KTM',
    category: 'Naked',
    price: 19599,
    cc: 1301,
    hp: 180,
    torque: '140 Nm',
    topSpeed: '280 km/h',
    weight: '189 kg',
    image: '/assets/aistudio/images__7__76d858e8.jpg',
    tagline: 'The Beast: Uncompromising Street Dominance',
    description: 'Built to rule the asphalt with staggering thrust and scalpel-sharp cornering.',
    features: ['LC8 V-Twin', 'WP APEX Suspension', 'MTC Traction Control', 'Supermoto Mode']
  },
  {
    id: 'bike-8',
    name: 'Hayabusa Gen 3 Ultimate',
    brand: 'Suzuki',
    category: 'Superbike',
    price: 19399,
    cc: 1340,
    hp: 190,
    torque: '150 Nm',
    topSpeed: '299 km/h',
    weight: '264 kg',
    image: '/assets/aistudio/x1080_f0fc5f7a.jpg',
    tagline: 'The Legendary Ultimate Sport Machine',
    description: 'Aerodynamic silhouette coupled with advanced electronic rider aids.',
    features: ['1340cc Inline-4', 'S.I.R.S. Electronics', 'Brembo Brakes', 'TFT Display']
  },
  {
    id: 'bike-9',
    name: 'CBR1000RR Midnight Matte',
    brand: 'Honda',
    category: 'Superbike',
    price: 18999,
    cc: 999,
    hp: 215,
    torque: '113 Nm',
    topSpeed: '299 km/h',
    weight: '196 kg',
    image: '/assets/aistudio/images__11__c6ed98a0.jpg',
    tagline: 'Pure Matte Black Track Precision',
    description: 'Sleek matte black finish with carbon detailing for ultimate track dominance.',
    features: ['Matte Bodywork', 'Radial Calipers', 'Quick Shifter', 'TFT Display']
  },
  {
    id: 'bike-10',
    name: 'Electric Blue Neon Sport',
    brand: 'MotoPulse Elite',
    category: 'Electric',
    price: 16500,
    cc: 0,
    hp: 140,
    torque: '200 Nm',
    topSpeed: '220 km/h',
    weight: '210 kg',
    image: '/assets/aistudio/images__10__04dd9ab2.jpg',
    tagline: 'Electric Torque with Glowing LED Rims',
    description: 'Electric superbikes equipped with glowing blue wheel rims and instant torque.',
    features: ['Instant Torque', 'Illuminated Rims', 'Regenerative Braking', 'DC Charging']
  },
  {
    id: 'bike-11',
    name: 'Red Neon Glow Track Edition',
    brand: 'MotoPulse Custom',
    category: 'Custom',
    price: 17200,
    cc: 998,
    hp: 195,
    torque: '135 Nm',
    topSpeed: '280 km/h',
    weight: '205 kg',
    image: '/assets/aistudio/images__9__38207ef5.jpg',
    tagline: 'Red Rim Lighting & Aggressive Stance',
    description: 'Custom red accent lighting on wheels and chassis for nighttime visibility.',
    features: ['Red Wheel LEDs', 'Custom Exhaust', 'Adjustable Suspension', 'Sport Tires']
  },
  {
    id: 'bike-12',
    name: 'White Sport Hyper-ED',
    brand: 'MotoPulse Pro',
    category: 'Electric',
    price: 15999,
    cc: 0,
    hp: 130,
    torque: '180 Nm',
    topSpeed: '210 km/h',
    weight: '205 kg',
    image: '/assets/aistudio/images__8__37a10509.jpg',
    tagline: 'Clean White Aerodynamic Electric Superbike',
    description: 'Futuristic white design with golden mechanical highlights and high-capacity battery.',
    features: ['White Fairing', 'Lithium Battery', 'Digital Cockpit', 'Dual Discs']
  },
  {
    id: 'bike-13',
    name: 'Black Minimalist Track Racer',
    brand: 'MotoPulse Racing',
    category: 'Superbike',
    price: 19499,
    cc: 999,
    hp: 208,
    torque: '115 Nm',
    topSpeed: '299 km/h',
    weight: '194 kg',
    image: '/assets/aistudio/ac0027cae8d07f30d03d50a90760850c_19f1b380.jpg',
    tagline: 'Minimalist Track Weapon in Solid Black',
    description: 'Stripped of all unnecessary weight with gold front forks and slick tires.',
    features: ['Gold USD Forks', 'Slick Tires', 'Race ECU', 'Lightweight Frame']
  },
  {
    id: 'bike-14',
    name: 'Black & Red Carbon Sport',
    brand: 'MotoPulse',
    category: 'Superbike',
    price: 21000,
    cc: 998,
    hp: 210,
    torque: '118 Nm',
    topSpeed: '305 km/h',
    weight: '192 kg',
    image: '/assets/aistudio/images__7__4f6201d9.jpg',
    tagline: 'Carbon Fiber Finishes with Red Pin-Striping',
    description: 'Exquisite carbon fiber weaves paired with subtle red pinstripes.',
    features: ['Carbon Weave', 'Brembo Stylema', 'Öhlins TTX', 'Titanium Headers']
  },
  {
    id: 'bike-15',
    name: 'BMW S1000RR Red Motorsport',
    brand: 'BMW',
    category: 'Superbike',
    price: 20995,
    cc: 999,
    hp: 205,
    torque: '113 Nm',
    topSpeed: '303 km/h',
    weight: '197 kg',
    image: '/assets/aistudio/images__5__9edb78eb.jpg',
    tagline: 'Vibrant Red BMW Superbike Edition',
    description: 'Eye-catching red motorsport livery with advanced ShiftCam technology.',
    features: ['ShiftCam Timing', 'Dynamic Damping', 'M Forged Wheels', 'Pro Modes']
  },
  {
    id: 'bike-16',
    name: 'Red Rider Track Session',
    brand: 'BMW',
    category: 'Superbike',
    price: 21495,
    cc: 999,
    hp: 205,
    torque: '113 Nm',
    topSpeed: '303 km/h',
    weight: '197 kg',
    image: '/assets/aistudio/images__4__2d627b3d.jpg',
    tagline: 'Track-Ready Red S1000RR in Action',
    description: 'Captured during high-speed evening track sessions with full racing aerodynamics.',
    features: ['Aero Windscreen', 'Launch Control', 'Pit Limiter', 'Race Calibration']
  },
  {
    id: 'bike-17',
    name: 'Pakistan Heavy Bikes Showcase Special',
    brand: 'MotoPulse Premier',
    category: 'Superbike',
    price: 23999,
    cc: 1000,
    hp: 210,
    torque: '115 Nm',
    topSpeed: '305 km/h',
    weight: '195 kg',
    image: '/assets/aistudio/best-heavy-bikes-in-pakistan_5dcb1742.webp',
    tagline: 'Flagship Heavy Bike Showcase Edition',
    description: 'Hand-picked elite motorcycle showcasing pristine aesthetics and exhaust roar.',
    features: ['Aftermarket Exhaust', 'Custom ECU', 'Pirelli Tires', 'Brembo Brakes']
  },
  {
    id: 'bike-18',
    name: 'Silver Horizon Hypersport',
    brand: 'MV Agusta',
    category: 'Superbike',
    price: 25999,
    cc: 998,
    hp: 208,
    torque: '115 Nm',
    topSpeed: '300 km/h',
    weight: '186 kg',
    image: '/assets/aistudio/images__2__1ba3f400.jpg',
    tagline: 'Silver Metallic Finish with Orange Accents',
    description: 'Brushed silver bodywork with striking orange highlights and lightweight trellis frame.',
    features: ['Trellis Frame', 'MVICS Electronics', 'Titanium Valves', 'Quickshift']
  },
  {
    id: 'bike-19',
    name: 'KTM RC 390 Track Edition',
    brand: 'KTM',
    category: 'Naked',
    price: 7499,
    cc: 373,
    hp: 44,
    torque: '37 Nm',
    topSpeed: '175 km/h',
    weight: '155 kg',
    image: '/assets/aistudio/images__1__82b7bbe6.jpg',
    tagline: 'Ready to Race Lightweight Corner Carver',
    description: 'Sharp orange and grey livery, WP APEX adjustable suspension.',
    features: ['WP APEX', 'Cornering MTC', 'Supermoto ABS', 'TFT Display']
  },
  {
    id: 'bike-20',
    name: 'Apex Neon Glow Special',
    brand: 'MotoPulse',
    category: 'Custom',
    price: 16999,
    cc: 998,
    hp: 190,
    torque: '130 Nm',
    topSpeed: '275 km/h',
    weight: '202 kg',
    image: '/assets/aistudio/image_107ae722.png',
    tagline: 'Glowing Wheel Rims & Custom Underglow',
    description: 'Custom showroom build featuring vibrant rim illumination and aggressive styling.',
    features: ['Rim Underglow', 'Custom Exhaust', 'Upgraded ECU', 'Sport Tires']
  },
  {
    id: 'bike-21',
    name: 'Showroom Racing Red Edition',
    brand: 'MotoPulse',
    category: 'Superbike',
    price: 22499,
    cc: 1000,
    hp: 215,
    torque: '118 Nm',
    topSpeed: '308 km/h',
    weight: '190 kg',
    image: '/assets/aistudio/image_56a44364.png',
    tagline: 'Pristine Red Track Machine on Paddock Stand',
    description: 'Showroom centerpiece ready for high-speed action and track dominance.',
    features: ['Paddock Stand', 'Carbon Bodywork', 'Brembo Calipers', 'Clip-ons']
  },
  {
    id: 'bike-22',
    name: 'Alpine Vista Cruiser',
    brand: 'Harley-Davidson',
    category: 'Cruiser',
    price: 22999,
    cc: 1745,
    hp: 86,
    torque: '145 Nm',
    topSpeed: '180 km/h',
    weight: '320 kg',
    image: '/assets/aistudio/images__13__eb04201a.jpg',
    tagline: 'Classic American Tourer',
    description: 'Engineered for long-distance highway comfort with supreme low-end grunt.',
    features: ['Twin Cam V-Twin', 'Touring Saddle', 'Cruise Control', 'Audio System']
  },
  {
    id: 'bike-23',
    name: 'Urban Street Fighter V2',
    brand: 'Ducati',
    category: 'Naked',
    price: 16995,
    cc: 955,
    hp: 153,
    torque: '101 Nm',
    topSpeed: '260 km/h',
    weight: '178 kg',
    image: '/assets/aistudio/images__12__9e2d1599.jpg',
    tagline: 'Stripped-Down Superbike Agility',
    description: 'Panigale V2 stripped of fairings with wide handlebars for street control.',
    features: ['Superquadro Engine', 'Electronics Suite', 'Steering Damper', 'Pirelli Tires']
  },
  {
    id: 'bike-24',
    name: 'Classic Heritage 883',
    brand: 'Triumph',
    category: 'Classic',
    price: 12995,
    cc: 900,
    hp: 65,
    torque: '80 Nm',
    topSpeed: '170 km/h',
    weight: '200 kg',
    image: '/assets/aistudio/images__1__0b747406.jpg',
    tagline: 'Vintage Charm with Modern Reliability',
    description: 'Spoke wheels, teardrop tank, and rich chrome finishes for the pure enthusiast.',
    features: ['Spoke Wheels', 'ABS', 'Traction Control', 'USB Port']
  },
  {
    id: 'bike-25',
    name: 'Midnight Cruiser Pro',
    brand: 'Indian',
    category: 'Cruiser',
    price: 24999,
    cc: 1890,
    hp: 110,
    torque: '168 Nm',
    topSpeed: '190 km/h',
    weight: '340 kg',
    image: '/assets/aistudio/images__2__42f86df8.jpg',
    tagline: 'Dark Custom Styling with ThunderStroke V-Twin',
    description: 'Blacked-out finishes, floorboards, and unmatched touring comfort.',
    features: ['ThunderStroke 116', 'Keyless Ignition', 'Ride Modes', 'LED Lighting']
  },
  {
    id: 'bike-26',
    name: 'Velocity Sport Special',
    brand: 'Yamaha',
    category: 'Superbike',
    price: 16999,
    cc: 998,
    hp: 200,
    torque: '111 Nm',
    topSpeed: '295 km/h',
    weight: '198 kg',
    image: '/assets/aistudio/images__3__8f36f67a.jpg',
    tagline: 'YZF-R1 Inspired Track Dominance',
    description: 'Crossplane engine architecture delivering direct throttle connection.',
    features: ['CP4 Engine', 'QSS', 'IMU', 'Deltabox Frame']
  },
  {
    id: 'bike-27',
    name: 'Aero Streamline GT',
    brand: 'Honda',
    category: 'Superbike',
    price: 18499,
    cc: 999,
    hp: 202,
    torque: '104 Nm',
    topSpeed: '298 km/h',
    weight: '201 kg',
    image: '/assets/aistudio/images__4__b9176720.jpg',
    tagline: 'Advanced Wind Tunnel Tested Fairing',
    description: 'Designed for effortless high-speed endurance and precise stability.',
    features: ['Wind Tunnel Tested', 'Electronic Suspension', 'Torque Control', 'Quickshifter']
  },
  {
    id: 'bike-28',
    name: 'Titanium Adventure Pro',
    brand: 'KTM',
    category: 'Adventure',
    price: 20499,
    cc: 1195,
    hp: 160,
    torque: '138 Nm',
    topSpeed: '240 km/h',
    weight: '225 kg',
    image: '/assets/aistudio/images__5__7b7bd18a.jpg',
    tagline: 'Unstoppable Off-Road & Asphalt Explorer',
    description: 'Ready for deserts, mountains, and long-distance touring adventures.',
    features: ['WP Suspension', 'Cornering ABS', 'Spoked Rims', 'TFT Touchscreen']
  },
  {
    id: 'bike-29',
    name: 'Street Custom Roadster',
    brand: 'Ducati',
    category: 'Custom',
    price: 17499,
    cc: 1100,
    hp: 86,
    torque: '88 Nm',
    topSpeed: '200 km/h',
    weight: '189 kg',
    image: '/assets/aistudio/images__6__264f126e.jpg',
    tagline: 'Land of Joy Custom Statement',
    description: 'Expressive styling with wide handlebars, custom paint, and V-Twin roar.',
    features: ['Desmodue Engine', 'LED Headlight', 'Cornering ABS', 'Custom Seat']
  },
  {
    id: 'bike-30',
    name: 'Enduro Expedition 890',
    brand: 'KTM',
    category: 'Adventure',
    price: 15799,
    cc: 889,
    hp: 105,
    torque: '100 Nm',
    topSpeed: '215 km/h',
    weight: '196 kg',
    image: '/assets/aistudio/images__8__3efd78ce.jpg',
    tagline: 'Lightweight Dirt & Trail Master',
    description: 'Agile adventure machine engineered for technical off-road trails.',
    features: ['LC8c Twin', 'Rally Mode', 'WP Suspension', 'Skid Plate']
  },
  {
    id: 'bike-31',
    name: 'Night Hawk Custom Bobber',
    brand: 'Honda',
    category: 'Custom',
    price: 13999,
    cc: 1100,
    hp: 87,
    torque: '98 Nm',
    topSpeed: '185 km/h',
    weight: '231 kg',
    image: '/assets/aistudio/images__9__9f935115.jpg',
    tagline: 'Low Slung Bobber Stance',
    description: 'Clean minimalist bobber styling with fat tires and solo bobber saddle.',
    features: ['Bobber Seat', 'Fat Front Tire', 'Matte Exhaust', 'Digital Speedo']
  },
  {
    id: 'bike-32',
    name: 'Grand Tourer Flagship Edition',
    brand: 'BMW',
    category: 'Adventure',
    price: 26999,
    cc: 1649,
    hp: 160,
    torque: '175 Nm',
    topSpeed: '220 km/h',
    weight: '343 kg',
    image: '/assets/aistudio/54e7bd5fcaf49743894420bdc18eaa92_f38c5bb7.jpg',
    tagline: 'Six-Cylinder Luxury Touring Supremacy',
    description: 'Legendary inline 6-cylinder engine delivering turbine-smooth power.',
    features: ['Inline 6', 'Adaptive Headlight', 'Navigation Audio', 'Central Locking']
  },
  {
    id: 'bike-33',
    name: 'MotoPulse Elite Custom Special',
    brand: 'MotoPulse Elite',
    category: 'Custom',
    price: 19999,
    cc: 1000,
    hp: 205,
    torque: '115 Nm',
    topSpeed: '300 km/h',
    weight: '195 kg',
    image: '/assets/aistudio/1_aDApN_xzNy___hxrxzI9nw_ff29cc3a.jpg',
    tagline: 'Custom Imported Showpiece Motorcycle',
    description: 'Immaculate imported custom showpiece featuring elite styling and high performance.',
    features: ['Custom Bodywork', 'Performance Exhaust', 'Brembo Brakes', 'Quickshifter']
  }
];

export default function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [activeTab, setActiveTab] = useState<'showroom' | 'contact' | 'login'>('showroom');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Modal states
  const [compareList, setCompareList] = useState<Motorcycle[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedBikeDetail, setSelectedBikeDetail] = useState<Motorcycle | null>(null);
  
  // Test Ride Modal
  const [isTestRideOpen, setIsTestRideOpen] = useState(false);
  const [testRideBike, setTestRideBike] = useState<string>(MOTORCYCLES[0].name);
  const [testRideDate, setTestRideDate] = useState('');
  const [testRideLocation, setTestRideLocation] = useState('New York Flagship');
  const [testRideSubmitted, setTestRideSubmitted] = useState(false);

  // Contact form state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });

  // Login form state & 3D Lamp-Pull feature (resets smoothly on sign in)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [isPasswordFocused, setIsPasswordFocused] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [isPulling, setIsPulling] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Filtered bikes (strict category matching)
  const filteredBikes = MOTORCYCLES.filter(bike => {
    const matchesCat = selectedCategory === 'All' || bike.category === selectedCategory;
    const matchesSearch = bike.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          bike.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          bike.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  // Pagination calculation
  const totalPages = Math.ceil(filteredBikes.length / itemsPerPage);
  const paginatedBikes = filteredBikes.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleCompare = (bike: Motorcycle) => {
    if (compareList.some(b => b.id === bike.id)) {
      setCompareList(compareList.filter(b => b.id !== bike.id));
    } else {
      if (compareList.length >= 3) {
        alert('You can compare up to 3 motorcycles simultaneously.');
        return;
      }
      setCompareList([...compareList, bike]);
    }
  };

  const pullLampString = () => {
    setIsPulling(true);
    setTimeout(() => {
      setLampOn(prev => !prev);
      setIsPulling(false);
    }, 300);
  };

  return (
    <div className={`min-h-screen flex flex-col selection:bg-red-600 selection:text-white transition-colors duration-300 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-900'
    }`}>
      
      {/* Top Navigation Bar */}
      <header className={`sticky top-0 z-40 backdrop-blur-md border-b px-6 py-4 flex items-center justify-between gap-8 transition-colors ${
        darkMode ? 'bg-slate-950/90 border-slate-800 text-white' : 'bg-white/90 border-slate-200 text-slate-900'
      }`}>
        <a href="#" onClick={() => setActiveTab('showroom')} className="flex items-center gap-2 group whitespace-nowrap shrink-0">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-red-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-red-600/30 group-hover:scale-105 transition-transform">
            <Bike className="w-6 h-6 stroke-[2.5]" />
          </div>
          <span className="text-xl font-bold font-display tracking-wider">MY BIKES WEBSITE</span>
        </a>

        {/* Navigation Tabs */}
        <nav className={`hidden md:flex items-center gap-2 p-1.5 rounded-xl border ${
          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
        }`}>
          <button 
            onClick={() => setActiveTab('showroom')} 
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
              activeTab === 'showroom' ? 'bg-red-600 text-white shadow-md' : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Showroom ({MOTORCYCLES.length})
          </button>
          <button 
            onClick={() => setActiveTab('contact')} 
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
              activeTab === 'contact' ? 'bg-red-600 text-white shadow-md' : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Contact Us
          </button>
          <button 
            onClick={() => setActiveTab('login')} 
            className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg transition-colors ${
              activeTab === 'login' ? 'bg-red-600 text-white shadow-md' : darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {isLoggedIn ? 'Account' : 'Login'}
          </button>
        </nav>

        <div className="flex items-center gap-4 shrink-0">
          {compareList.length > 0 && activeTab === 'showroom' && (
            <button 
              onClick={() => setIsCompareOpen(true)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap ${
                darkMode ? 'bg-slate-800 border-slate-700 text-amber-400 hover:bg-slate-700' : 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
              }`}
            >
              Compare ({compareList.length})
            </button>
          )}

          {/* Theme Toggle Button: Sun = Dark Background, Moon = White Background */}
          <button 
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all flex items-center gap-2 ${
              darkMode 
                ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20' 
                : 'bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200'
            }`}
            title={darkMode ? "Sun Active (Dark Background)" : "Moon Active (White Background)"}
          >
            {darkMode ? (
              <>
                <span className="text-base">☀️</span> <span>Sun (Dark BG)</span>
              </>
            ) : (
              <>
                <span className="text-base">🌙</span> <span>Moon (White BG)</span>
              </>
            )}
          </button>

          <button 
            onClick={() => setIsTestRideOpen(true)}
            className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white bg-red-600 rounded-lg hover:bg-red-500 transition-all shadow-lg shadow-red-600/30 whitespace-nowrap hidden sm:block"
          >
            Book Test Ride
          </button>
        </div>
      </header>

      {/* Mobile Nav Tabs */}
      <div className={`flex md:hidden border-b p-2 justify-around ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
        <button 
          onClick={() => setActiveTab('showroom')} 
          className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'showroom' ? 'bg-red-600 text-white' : darkMode ? 'text-slate-400' : 'text-slate-600'}`}
        >
          Showroom
        </button>
        <button 
          onClick={() => setActiveTab('contact')} 
          className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'contact' ? 'bg-red-600 text-white' : darkMode ? 'text-slate-400' : 'text-slate-600'}`}
        >
          Contact
        </button>
        <button 
          onClick={() => setActiveTab('login')} 
          className={`px-3 py-1.5 text-xs font-bold rounded-lg ${activeTab === 'login' ? 'bg-red-600 text-white' : darkMode ? 'text-slate-400' : 'text-slate-600'}`}
        >
          {isLoggedIn ? 'Account' : 'Login'}
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* SHOWROOM TAB */}
        {activeTab === 'showroom' && (
          <div>
            {/* Hero Banner */}
            <section className={`relative overflow-hidden border-b ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
              <div className="absolute inset-0 z-0 opacity-40">
                <img 
                  src="/assets/aistudio/x1080_f0fc5f7a.jpg" 
                  alt="Superbike showroom banner" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/aistudio/images__6__296cb8a1.jpg';
                  }}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${darkMode ? 'from-slate-950 via-slate-950/60' : 'from-white via-white/60'} to-transparent`}></div>
              </div>

              <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-32 flex flex-col items-start gap-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold uppercase tracking-widest">
                  <FlameIcon className="w-3.5 h-3.5" /> Flagship Motorbike Showroom & Gallery
                </div>
                
                <h1 className={`text-4xl md:text-6xl lg:text-7xl font-bold font-display tracking-tight max-w-3xl leading-none text-balance ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  EXCLUSIVE SHOWROOM <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-amber-400">INVENTORY</span>
                </h1>
                
                <p className={`text-base md:text-lg max-w-xl font-normal ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  Browse through all {MOTORCYCLES.length} imported motorcycles page by page. Verified Top Speed, high-res images, and VIP test rides.
                </p>

                <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl mt-8 pt-8 border-t ${darkMode ? 'border-slate-800/80' : 'border-slate-200'}`}>
                  <div>
                    <div className={`text-2xl md:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>228 HP</div>
                    <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Max Power Output</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold font-display text-red-500">337 km/h</div>
                    <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Verified Top Speed</div>
                  </div>
                  <div>
                    <div className={`text-2xl md:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>{MOTORCYCLES.length} Bikes</div>
                    <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Total Showroom Models</div>
                  </div>
                  <div>
                    <div className="text-2xl md:text-3xl font-bold font-display text-amber-500">100% Loaded</div>
                    <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>All Assets Verified</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Catalog Section */}
            <section id="catalog" className="max-w-7xl mx-auto px-6 py-16">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div>
                  <h2 className={`text-3xl md:text-4xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>CATALOG INVENTORY ({filteredBikes.length})</h2>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Showing page {currentPage} of {totalPages || 1} (8 models per page)</p>
                </div>

                {/* Search Bar */}
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                  <input 
                    type="text" 
                    placeholder="Search model or brand..." 
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setCurrentPage(1);
                    }}
                    className={`w-full rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-red-500 transition-colors ${
                      darkMode ? 'bg-slate-900 border border-slate-800 text-white placeholder-slate-500' : 'bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-400'
                    }`}
                  />
                </div>
              </div>

              {/* Category Filters */}
              <div className={`flex flex-wrap items-center gap-2 mb-8 pb-4 border-b ${darkMode ? 'border-slate-800/80' : 'border-slate-200'}`}>
                {['All', 'Superbike', 'Naked', 'Adventure', 'Cruiser', 'Classic', 'Electric', 'Custom'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap ${
                      selectedCategory === cat 
                        ? 'bg-red-600 text-white shadow-md shadow-red-600/30' 
                        : darkMode ? 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800' : 'bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Motorcycle Grid */}
              {paginatedBikes.length === 0 ? (
                <div className={`py-20 text-center rounded-2xl border ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                  <Bike className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>No motorcycles found</h3>
                  <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Try adjusting your filters or search query.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {paginatedBikes.map(bike => {
                    const isCompared = compareList.some(b => b.id === bike.id);
                    return (
                      <div 
                        key={bike.id}
                        className={`rounded-2xl border overflow-hidden group hover:border-slate-600 transition-all duration-300 flex flex-col shadow-lg ${
                          darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-slate-200/50'
                        }`}
                      >
                        <div className={`relative h-56 overflow-hidden flex items-center justify-center p-3 ${
                          darkMode ? 'bg-slate-950' : 'bg-slate-100'
                        }`}>
                          <img 
                            src={bike.image} 
                            alt={bike.name} 
                            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                            referrerPolicy="no-referrer"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = '/assets/aistudio/images__6__296cb8a1.jpg';
                            }}
                          />
                          <div className="absolute top-3 left-3 flex items-center gap-1.5">
                            <span className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider backdrop-blur-md rounded-lg border ${
                              darkMode ? 'bg-slate-950/80 text-white border-slate-800' : 'bg-white/90 text-slate-800 border-slate-200'
                            }`}>
                              {bike.brand}
                            </span>
                            <span className="px-2 py-1 text-xs font-semibold bg-red-600/90 text-white rounded-lg">
                              {bike.category}
                            </span>
                          </div>

                          <button
                            onClick={() => toggleCompare(bike)}
                            className={`absolute top-3 right-3 px-2 py-1 text-xs font-semibold rounded-lg backdrop-blur-md transition-all ${
                              isCompared 
                                ? 'bg-amber-500 text-slate-950 font-bold' 
                                : darkMode ? 'bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800' : 'bg-white/90 text-slate-700 hover:text-slate-900 border border-slate-200'
                            }`}
                          >
                            {isCompared ? 'Comparing' : '+ Compare'}
                          </button>
                        </div>

                        <div className="p-5 flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h3 className={`text-base font-bold font-display group-hover:text-red-500 transition-colors truncate ${
                                darkMode ? 'text-white' : 'text-slate-900'
                              }`}>{bike.name}</h3>
                              <span className="text-base font-bold font-display text-amber-500 shrink-0">${bike.price.toLocaleString()}</span>
                            </div>
                            <p className={`text-xs italic mb-3 line-clamp-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{bike.tagline}</p>

                            {/* Key Specs */}
                            <div className={`grid grid-cols-3 gap-1 py-2 my-2 border-y text-center ${
                              darkMode ? 'border-slate-800' : 'border-slate-200'
                            }`}>
                              <div>
                                <div className="text-[10px] text-slate-500">CC</div>
                                <div className={`text-xs font-bold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{bike.cc} cc</div>
                              </div>
                              <div className={`border-x ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                                <div className="text-[10px] text-slate-500">POWER</div>
                                <div className="text-xs font-bold text-red-500 mt-0.5">{bike.hp} HP</div>
                              </div>
                              <div>
                                <div className="text-[10px] text-slate-500">SPEED</div>
                                <div className={`text-xs font-bold mt-0.5 ${darkMode ? 'text-white' : 'text-slate-900'}`}>{bike.topSpeed}</div>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-2">
                            <button
                              onClick={() => setSelectedBikeDetail(bike)}
                              className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-xl transition-colors text-center ${
                                darkMode ? 'bg-slate-800 hover:bg-slate-700 text-white' : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                              }`}
                            >
                              Specs
                            </button>
                            <button
                              onClick={() => {
                                setTestRideBike(bike.name);
                                setIsTestRideOpen(true);
                              }}
                              className="px-3 py-2 text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white rounded-xl transition-colors shadow-md shadow-red-600/20"
                            >
                              Test Ride
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="mt-12 flex items-center justify-center gap-2">
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className={`px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed border ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Previous
                  </button>

                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-xl text-xs font-bold transition-all border ${
                        currentPage === page
                          ? 'bg-red-600 text-white border-red-600 shadow-lg shadow-red-600/30'
                          : darkMode ? 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className={`px-4 py-2 rounded-xl text-xs font-bold disabled:opacity-40 disabled:cursor-not-allowed border ${
                      darkMode ? 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white' : 'bg-slate-100 border-slate-200 text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Next
                  </button>
                </div>
              )}
            </section>
          </div>
        )}

        {/* CONTACT US TAB */}
        {activeTab === 'contact' && (
          <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold uppercase tracking-widest">
                Get In Touch
              </span>
              <h2 className={`text-4xl font-bold font-display mt-3 ${darkMode ? 'text-white' : 'text-slate-900'}`}>CONTACT MOTOPULSE SHOWROOM</h2>
              <p className={`text-sm mt-2 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Have inquiries regarding custom motorcycles, financing, or global shipping? Our concierge team is ready to assist 24/7.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <div className={`p-8 rounded-2xl border space-y-8 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                <h3 className={`text-2xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>Showroom Headquarters</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Global Flagship Tower</div>
                      <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>742 Evergreen Terrace, Suite 400, New York, NY 10001</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-red-600/10 border border-red-600/30 flex items-center justify-center text-red-500 shrink-0">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>VIP Inquiries Email</div>
                      <div className={`text-xs mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>concierge@motopulse-showroom.com</div>
                    </div>
                  </div>
                </div>

                <div className={`pt-6 border-t ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                  <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Showroom Operating Hours</div>
                  <div className={`text-xs space-y-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    <div>Monday – Friday: 9:00 AM – 8:00 PM EST</div>
                    <div>Saturday – Sunday: 10:00 AM – 6:00 PM EST</div>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className={`p-8 rounded-2xl border ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                {contactSubmitted ? (
                  <div className="py-16 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className={`text-2xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>Message Received!</h3>
                    <p className={`text-xs max-w-sm mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Thank you, <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{contactForm.name}</span>. Our senior showroom advisor will reach out to you within 2 business hours.</p>
                    <button 
                      onClick={() => {
                        setContactSubmitted(false);
                        setContactForm({ name: '', email: '', message: '' });
                      }}
                      className="px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs mt-4 shadow-lg shadow-red-600/30"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={e => {
                    e.preventDefault();
                    setContactSubmitted(true);
                  }} className="space-y-4">
                    <h3 className={`text-2xl font-bold font-display mb-2 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Send an Inquiry</h3>
                    <p className={`text-xs mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Fill out the form below and our team will get back to you promptly.</p>

                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Full Name</label>
                      <input 
                        type="text" 
                        required 
                        placeholder="Alex Mercer"
                        value={contactForm.name}
                        onChange={e => setContactForm({...contactForm, name: e.target.value})}
                        className={`w-full rounded-xl px-4 py-3 text-xs focus:border-red-500 focus:outline-none ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-white placeholder-slate-600' : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400'
                        }`} 
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Email Address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="alex@example.com"
                        value={contactForm.email}
                        onChange={e => setContactForm({...contactForm, email: e.target.value})}
                        className={`w-full rounded-xl px-4 py-3 text-xs focus:border-red-500 focus:outline-none ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-white placeholder-slate-600' : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400'
                        }`} 
                      />
                    </div>

                    <div>
                      <label className={`block text-xs font-semibold uppercase tracking-wider mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Your Inquiry / Message</label>
                      <textarea 
                        rows={4} 
                        required 
                        placeholder="I would like to inquire about test driving the Ducati Panigale V4R..."
                        value={contactForm.message}
                        onChange={e => setContactForm({...contactForm, message: e.target.value})}
                        className={`w-full rounded-xl px-4 py-3 text-xs focus:border-red-500 focus:outline-none resize-none ${
                          darkMode ? 'bg-slate-950 border border-slate-800 text-white placeholder-slate-600' : 'bg-white border border-slate-300 text-slate-900 placeholder-slate-400'
                        }`} 
                      ></textarea>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-red-600/30 transition-all"
                    >
                      <Send className="w-4 h-4" /> Send Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}

        {/* LOGIN TAB - 3D LAMP-PULL INTERACTIVE ROOM LOGIN PAGE */}
        {activeTab === 'login' && (
          <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-12 select-none">
            
            {/* Pull Instruction Banner */}
            <div className="absolute top-6 z-30 text-center text-[11px] font-mono tracking-widest text-slate-400 uppercase pointer-events-none animate-pulse">
              PULL THE STRING TO TOGGLE LOGIN LIGHT
            </div>

            {/* 3D Room Floor & Atmosphere */}
            <div className="absolute inset-0 bg-radial from-slate-900 via-slate-950 to-black pointer-events-none"></div>

            {/* Glowing Light Cone when lampOn is true */}
            {lampOn && (
              <div className="absolute top-0 left-1/4 w-[600px] h-full bg-gradient-to-b from-amber-300/35 via-amber-500/10 to-transparent pointer-events-none blur-3xl transform -rotate-12 transition-all duration-700"></div>
            )}

            {/* Floor Lamp on the Left */}
            <div className="absolute left-10 md:left-24 top-0 h-full flex flex-col items-center z-20 pointer-events-none">
              {/* Lamp Pole Stand */}
              <div className="w-3 h-32 bg-slate-800 rounded-t-full shadow-lg"></div>
              {/* Lamp Shade */}
              <div className="w-36 h-20 bg-gradient-to-b from-slate-700 to-slate-900 rounded-b-3xl border-t-2 border-amber-400 shadow-2xl relative flex items-center justify-center">
                {/* Bulb glow */}
                {lampOn && (
                  <div className="absolute inset-0 bg-amber-300 rounded-b-3xl blur-md opacity-90 animate-pulse"></div>
                )}
              </div>

              {/* Hanging Pull String & Bead */}
              <div 
                onClick={pullLampString}
                className="group relative cursor-pointer pointer-events-auto flex flex-col items-center pt-1"
                title="Click or pull string to toggle light"
              >
                {/* String wire */}
                <div className={`w-0.5 bg-amber-200/80 transition-all duration-300 ${isPulling ? 'h-36' : 'h-28'}`}></div>
                {/* Pull Bead */}
                <div className="w-5 h-7 bg-gradient-to-tr from-amber-500 to-amber-300 rounded-full shadow-lg group-hover:scale-125 transition-transform flex items-center justify-center border border-amber-600">
                  <div className="w-1.5 h-1.5 bg-amber-900 rounded-full"></div>
                </div>
              </div>
            </div>

            {/* Login Card on the Right (Visible ONLY when lampOn is true) */}
            <div className={`relative z-20 w-full max-w-md transition-all duration-700 transform ${
              lampOn ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95 pointer-events-none'
            }`}>
              <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-8 shadow-2xl shadow-amber-500/10">
                
                {/* Adorable Puppy Character that covers its eyes when password is focused */}
                {!isLoggedIn && <CutePuppy eyesCovered={isPasswordFocused} />}

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold font-display text-white tracking-wide">Welcome Back</h3>
                  <p className="text-xs text-slate-400 mt-1">Pull the lamp string anytime to turn off lights.</p>
                </div>

                {isLoggedIn ? (
                  <div className="text-center space-y-4 py-8">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                      <User className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold font-display text-white">Successfully Logged In!</h3>
                    <p className="text-xs text-slate-400">Connected as <span className="text-white font-semibold">{loginEmail}</span></p>

                    <button 
                      onClick={() => {
                        setIsLoggedIn(false);
                        setLoginEmail('');
                        setLoginPassword('');
                        setLampOn(false); // smoothly reset lamp state on sign out
                      }}
                      className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold uppercase tracking-wider rounded-xl text-xs mt-6 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                ) : (
                  <form onSubmit={e => {
                    e.preventDefault();
                    setIsLoggedIn(true);
                  }} className="space-y-4">
                    
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Email address</label>
                      <input 
                        type="email" 
                        required 
                        placeholder="user@example.com"
                        value={loginEmail}
                        onChange={e => setLoginEmail(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:border-red-500 focus:outline-none" 
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">Password</label>
                      <input 
                        type="password" 
                        required 
                        placeholder="••••••••"
                        value={loginPassword}
                        onChange={e => setLoginPassword(e.target.value)}
                        onFocus={() => setIsPasswordFocused(true)}
                        onBlur={() => setIsPasswordFocused(false)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-600 focus:border-red-500 focus:outline-none" 
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-3.5 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs mt-4 shadow-lg shadow-red-600/30 transition-all"
                    >
                      SIGN IN
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        )}

      </main>

      {/* Footer */}
      <footer className={`border-t py-12 px-6 mt-20 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center text-white">
              <Bike className="w-5 h-5" />
            </div>
            <span className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>MOTOPULSE SHOWROOM</span>
          </div>
          <p className={`text-xs text-center md:text-left ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
            © 2026 MotoPulse Motors Inc. All imported motorcycle inventory secured.
          </p>
          <button 
            onClick={() => setActiveTab('contact')}
            className="px-5 py-2 text-xs font-bold uppercase tracking-wider text-white bg-red-600 rounded-lg hover:bg-red-500 transition-all"
          >
            Contact Concierge
          </button>
        </div>
      </footer>

      {/* Compare Modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`border rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 relative ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
          }`}>
            <button 
              onClick={() => setIsCompareOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-2xl font-bold font-display mb-6">MOTORCYCLE COMPARISON MATRIX</h3>

            <div className="grid grid-cols-4 gap-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider pt-16">Metrics</div>
              {compareList.map(bike => (
                <div key={bike.id} className={`p-4 rounded-xl border text-center ${darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'}`}>
                  <div className={`h-20 flex items-center justify-center mb-2 rounded-lg ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                    <img src={bike.image} alt={bike.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
                  </div>
                  <div className="font-bold text-sm truncate">{bike.name}</div>
                  <div className="text-amber-500 font-bold text-xs">${bike.price.toLocaleString()}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-4">
              <div className={`grid grid-cols-4 gap-4 py-3 border-b text-sm ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-slate-500 font-medium">Category</div>
                {compareList.map(b => <div key={b.id} className="text-center">{b.category}</div>)}
              </div>
              <div className={`grid grid-cols-4 gap-4 py-3 border-b text-sm ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-slate-500 font-medium">Displacement</div>
                {compareList.map(b => <div key={b.id} className="text-center">{b.cc} cc</div>)}
              </div>
              <div className={`grid grid-cols-4 gap-4 py-3 border-b text-sm ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-slate-500 font-medium">Power</div>
                {compareList.map(b => <div key={b.id} className="text-red-500 font-bold text-center">{b.hp} HP</div>)}
              </div>
              <div className={`grid grid-cols-4 gap-4 py-3 border-b text-sm ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-slate-500 font-medium">Torque</div>
                {compareList.map(b => <div key={b.id} className="text-center text-xs">{b.torque}</div>)}
              </div>
              <div className={`grid grid-cols-4 gap-4 py-3 border-b text-sm ${darkMode ? 'border-slate-800' : 'border-slate-200'}`}>
                <div className="text-slate-500 font-medium">Top Speed</div>
                {compareList.map(b => <div key={b.id} className="text-center">{b.topSpeed}</div>)}
              </div>
              <div className="grid grid-cols-4 gap-4 py-3 text-sm">
                <div className="text-slate-500 font-medium">Wet Weight</div>
                {compareList.map(b => <div key={b.id} className="text-center">{b.weight}</div>)}
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-4">
              <button 
                onClick={() => setCompareList([])}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold"
              >
                Clear Comparison
              </button>
              <button 
                onClick={() => setIsCompareOpen(false)}
                className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-bold"
              >
                Close Matrix
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bike Details Modal */}
      {selectedBikeDetail && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`border rounded-2xl w-full max-w-2xl overflow-hidden p-6 relative ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
          }`}>
            <button 
              onClick={() => setSelectedBikeDetail(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800 z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`aspect-[16/9] overflow-hidden rounded-xl mb-6 relative flex items-center justify-center p-4 ${
              darkMode ? 'bg-slate-950' : 'bg-slate-100'
            }`}>
              <img src={selectedBikeDetail.image} alt={selectedBikeDetail.name} className="w-full h-full object-contain" referrerPolicy="no-referrer" />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-lg uppercase">{selectedBikeDetail.brand}</span>
              </div>
            </div>

            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold font-display">{selectedBikeDetail.name}</h3>
                <p className="text-xs text-slate-500 italic mt-1">{selectedBikeDetail.tagline}</p>
              </div>
              <div className="text-2xl font-bold font-display text-amber-500">${selectedBikeDetail.price.toLocaleString()}</div>
            </div>

            <p className={`text-sm leading-relaxed mb-6 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{selectedBikeDetail.description}</p>

            <div className="mb-6">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Key Technologies & Features</h4>
              <div className="grid grid-cols-2 gap-3">
                {selectedBikeDetail.features.map((feat, idx) => (
                  <div key={idx} className={`flex items-center gap-2 p-3 rounded-xl border text-xs ${
                    darkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}>
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                onClick={() => {
                  setTestRideBike(selectedBikeDetail.name);
                  setSelectedBikeDetail(null);
                  setIsTestRideOpen(true);
                }}
                className="flex-1 py-3 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs transition-colors shadow-lg shadow-red-600/30"
              >
                Book Test Ride
              </button>
              <button 
                onClick={() => setSelectedBikeDetail(null)}
                className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold uppercase tracking-wider rounded-xl text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Test Ride Booking Modal */}
      {isTestRideOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`border rounded-2xl w-full max-w-md p-6 relative ${
            darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200 text-slate-900 shadow-2xl'
          }`}>
            <button 
              onClick={() => {
                setIsTestRideOpen(false);
                setTestRideSubmitted(false);
              }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            {testRideSubmitted ? (
              <div className="py-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold font-display">Test Ride Confirmed!</h3>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Your appointment for <span className="font-semibold">{testRideBike}</span> at <span className="font-semibold">{testRideLocation}</span> has been successfully scheduled. Our concierge will contact you shortly.</p>
                <button 
                  onClick={() => {
                    setIsTestRideOpen(false);
                    setTestRideSubmitted(false);
                  }}
                  className="w-full py-3 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs mt-4"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={e => {
                e.preventDefault();
                setTestRideSubmitted(true);
              }} className="space-y-4">
                <h3 className="text-xl font-bold font-display mb-2">BOOK A VIP TEST RIDE</h3>
                <p className={`text-xs mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Experience the adrenaline firsthand at our certified showrooms.</p>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Selected Model</label>
                  <select 
                    value={testRideBike} 
                    onChange={e => setTestRideBike(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2.5 text-xs ${
                      darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  >
                    {MOTORCYCLES.map(b => <option key={b.id} value={b.name}>{b.name} (${b.price})</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Showroom Location</label>
                  <select 
                    value={testRideLocation} 
                    onChange={e => setTestRideLocation(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2.5 text-xs ${
                      darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  >
                    <option value="New York Flagship">New York Flagship Tower</option>
                    <option value="Los Angeles Studio">Los Angeles Beverly Studio</option>
                    <option value="Miami Hub">Miami Oceanfront Hub</option>
                    <option value="London Center">London Mayfair Center</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Preferred Date</label>
                  <input 
                    type="date" 
                    required
                    value={testRideDate}
                    onChange={e => setTestRideDate(e.target.value)}
                    className={`w-full rounded-xl px-3 py-2.5 text-xs ${
                      darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-50 border border-slate-300 text-slate-900'
                    }`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Full Name</label>
                    <input type="text" required placeholder="Alex Mercer" className={`w-full rounded-xl px-3 py-2.5 text-xs ${darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-50 border border-slate-300 text-slate-900'}`} />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1 text-slate-500">Phone</label>
                    <input type="tel" required placeholder="+1 (555) 019-2831" className={`w-full rounded-xl px-3 py-2.5 text-xs ${darkMode ? 'bg-slate-950 border border-slate-800 text-white' : 'bg-slate-50 border border-slate-300 text-slate-900'}`} />
                  </div>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-wider rounded-xl text-xs mt-4 shadow-lg shadow-red-600/30"
                >
                  Confirm Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

function CutePuppy({ eyesCovered }: { eyesCovered: boolean }) {
  return (
    <div className="w-24 h-24 mx-auto mb-4 relative flex items-center justify-center">
      {/* Puppy Head */}
      <div className="w-20 h-20 bg-amber-200 rounded-full relative shadow-inner flex items-center justify-center border-2 border-amber-300">
        {/* Ears */}
        <div className={`absolute -top-2 -left-2 w-7 h-9 bg-amber-700 rounded-full transform -rotate-12 transition-all duration-300 ${eyesCovered ? '-rotate-45 -translate-y-1' : ''}`}></div>
        <div className={`absolute -top-2 -right-2 w-7 h-9 bg-amber-700 rounded-full transform rotate-12 transition-all duration-300 ${eyesCovered ? 'rotate-45 -translate-y-1' : ''}`}></div>
        
        {/* Eyes */}
        <div className="flex gap-4 relative z-10 mb-2">
          <div className="w-2.5 h-3 bg-slate-900 rounded-full flex items-center justify-center">
            {!eyesCovered && <div className="w-1 h-1 bg-white rounded-full mb-1 ml-0.5"></div>}
          </div>
          <div className="w-2.5 h-3 bg-slate-900 rounded-full flex items-center justify-center">
            {!eyesCovered && <div className="w-1 h-1 bg-white rounded-full mb-1 ml-0.5"></div>}
          </div>
        </div>

        {/* Snout & Nose */}
        <div className="absolute bottom-5 w-8 h-6 bg-amber-100 rounded-full flex flex-col items-center justify-center">
          <div className="w-3 h-2 bg-slate-900 rounded-full mb-0.5"></div>
          <div className="w-1.5 h-2 bg-slate-900 rounded-b-full"></div>
        </div>

        {/* Paws that cover eyes when eyesCovered is true */}
        <div className={`absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300 transform ${
          eyesCovered ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-6 scale-50 pointer-events-none'
        }`}>
          <div className="w-8 h-8 bg-amber-700 rounded-full shadow-lg border border-amber-800 -rotate-12"></div>
          <div className="w-8 h-8 bg-amber-700 rounded-full shadow-lg border border-amber-800 rotate-12"></div>
        </div>
      </div>
    </div>
  );
}

function FlameIcon(props: any) {
  return (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.29 1-3.25Z"/>
    </svg>
  );
}
