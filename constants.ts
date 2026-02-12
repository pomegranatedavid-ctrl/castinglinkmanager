
import { Actor, Project, Booking, Gender, Ethnicity, BookingStatus, Producer } from './types';

const DEFAULT_SCHEDULE = {
  monday: '09:00 - 18:00',
  tuesday: '09:00 - 18:00',
  wednesday: '09:00 - 18:00',
  thursday: '09:00 - 18:00',
  friday: 'Unavailable', // Common day off
  saturday: '10:00 - 14:00',
  sunday: '09:00 - 18:00',
};

export const MOCK_ACTORS: Actor[] = [
  {
    id: 'a1',
    fullName: 'Mohammed Al-Salem',
    phone: '966500000001',
    age: 28,
    gender: Gender.Male,
    ethnicity: Ethnicity.Saudi,
    heightCm: 178,
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80', 
    rating: 5,
    notes: 'Excellent comedic timing. Fluent in English.',
    unavailableDates: ['2023-11-15', '2023-11-16'],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Saudi',
    clothingSize: 'M',
    pantsSize: '32',
    shoeSize: '42',
    skinColor: 'Olive',
    eyeColor: 'Brown',
    gallery: [
        'https://images.unsplash.com/photo-1480455624313-e29b44bbfde1?w=800&q=80',
        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
        'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=800&q=80'
    ]
  },
  {
    id: 'a2',
    fullName: 'Sara Ahmed',
    phone: '966500000002',
    age: 24,
    gender: Gender.Female,
    ethnicity: Ethnicity.Saudi,
    heightCm: 165,
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&q=80',
    rating: 4,
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE, friday: '13:00 - 20:00' },
    nationality: 'Saudi',
    clothingSize: 'S',
    pantsSize: '28',
    shoeSize: '38',
    skinColor: 'Light Olive',
    eyeColor: 'Hazel',
    gallery: [
        'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=800&q=80',
        'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80'
    ]
  },
  {
    id: 'a3',
    fullName: 'Fahad Al-Qahtani',
    phone: '966500000003',
    age: 35,
    gender: Gender.Male,
    ethnicity: Ethnicity.Saudi,
    heightCm: 182,
    photoUrl: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=800&q=80',
    rating: 5,
    notes: 'Has a beard, good for historical roles. Voice over experience.',
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Saudi',
    clothingSize: 'L',
    pantsSize: '34',
    shoeSize: '44',
    skinColor: 'Tan',
    eyeColor: 'Dark Brown'
  },
  {
    id: 'a4',
    fullName: 'James Wilson',
    phone: '966500000004',
    age: 30,
    gender: Gender.Male,
    ethnicity: Ethnicity.Caucasian,
    heightCm: 180,
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80',
    rating: 3,
    unavailableDates: ['2023-11-20'],
    weeklyAvailability: { ...DEFAULT_SCHEDULE, sunday: 'Unavailable' },
    nationality: 'British',
    clothingSize: 'L',
    pantsSize: '33',
    shoeSize: '43',
    skinColor: 'Fair',
    eyeColor: 'Blue'
  },
  {
    id: 'a5',
    fullName: 'Layla Mansour',
    phone: '966500000005',
    age: 22,
    gender: Gender.Female,
    ethnicity: Ethnicity.Saudi,
    heightCm: 160,
    photoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&q=80',
    rating: 4,
    notes: 'Commercial face. Energetic.',
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Saudi',
    clothingSize: 'XS',
    pantsSize: '26',
    shoeSize: '37',
    skinColor: 'Medium',
    eyeColor: 'Brown'
  },
  {
    id: 'a6',
    fullName: 'Omar Khalid',
    phone: '966500000006',
    age: 42,
    gender: Gender.Male,
    ethnicity: Ethnicity.ArabOther,
    heightCm: 175,
    photoUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&q=80',
    rating: 5,
    notes: 'Distinguished look. Good for CEO/Manager roles.',
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Egyptian',
    clothingSize: 'XL',
    pantsSize: '36',
    shoeSize: '43',
    skinColor: 'Medium',
    eyeColor: 'Brown'
  },
   {
    id: 'a7',
    fullName: 'Amira Yousif',
    phone: '966500000007',
    age: 27,
    gender: Gender.Female,
    ethnicity: Ethnicity.ArabOther,
    heightCm: 168,
    photoUrl: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=800&q=80',
    rating: 4,
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Lebanese',
    clothingSize: 'S',
    pantsSize: '29',
    shoeSize: '38',
    skinColor: 'Light',
    eyeColor: 'Green'
  },
   {
    id: 'a8',
    fullName: 'Chen Wei',
    phone: '966500000008',
    age: 26,
    gender: Gender.Male,
    ethnicity: Ethnicity.Asian,
    heightCm: 172,
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
    rating: 4,
    unavailableDates: [],
    weeklyAvailability: { ...DEFAULT_SCHEDULE },
    nationality: 'Chinese',
    clothingSize: 'M',
    pantsSize: '30',
    shoeSize: '41',
    skinColor: 'Light',
    eyeColor: 'Brown'
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Ramadan Commercial - Dairy',
    producerCompany: 'Al Marai Media',
    producerContactName: 'Khalid Producer',
    producerPhone: '966555555555',
    locationUrl: 'https://maps.google.com/?q=Riyadh+Media+City',
    shootDate: '2023-11-15',
    budgetPerActor: 1500,
    currency: 'SAR',
    status: 'Active',
    requirements: {
      gender: Gender.Male,
      minAge: 20,
      maxAge: 40,
      ethnicity: Ethnicity.Saudi
    }
  },
  {
    id: 'p2',
    title: 'Corporate Video - Banking',
    producerCompany: 'Riyadh Bank',
    producerContactName: 'Noura Manager',
    producerPhone: '966555555556',
    locationUrl: 'https://maps.google.com/?q=KAFD',
    shootDate: '2023-11-20',
    budgetPerActor: 2000,
    currency: 'SAR',
    status: 'Draft',
    requirements: {
      gender: Gender.Female,
      minAge: 22,
      maxAge: 30,
      ethnicity: Ethnicity.Saudi
    }
  }
];

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: 'b1',
    projectId: 'p1',
    actorId: 'a1',
    status: BookingStatus.Booked,
    standardHours: 6,
    workedHours: 0,
    baseFee: 1500,
    overtimeFee: 0
  }
];

export const MOCK_PRODUCERS: Producer[] = [
  {
    id: 'pr1',
    companyName: 'Al Marai Media',
    contactName: 'Khalid Producer',
    phone: '966555555555',
    email: 'khalid@almarai-media.com',
    location: 'Riyadh Media City',
    website: 'https://almarai.com',
    notes: 'Major client for Ramadan campaigns. Prefers traditional Saudi look.',
    logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=100&h=100&fit=crop&q=80'
  },
  {
    id: 'pr2',
    companyName: 'Riyadh Bank',
    contactName: 'Noura Manager',
    phone: '966555555556',
    email: 'noura@riyadhbank.com',
    location: 'KAFD, Tower 3',
    website: 'https://riyadhbank.com',
    notes: 'Corporate shoots only. High budget, strict schedules.',
    logoUrl: 'https://images.unsplash.com/photo-1554774853-719586f8c277?w=100&h=100&fit=crop&q=80'
  },
  {
    id: 'pr3',
    companyName: 'Creative Vision',
    contactName: 'Ahmed Director',
    phone: '966555555557',
    email: 'ahmed@creativevision.sa',
    location: 'Olaya Street, Riyadh',
    website: 'https://creativevision.sa',
    notes: 'Independent production house. Good for creative/artistic projects.',
    logoUrl: 'https://images.unsplash.com/photo-1622675363311-ac22f5a975cd?w=100&h=100&fit=crop&q=80'
  }
];
