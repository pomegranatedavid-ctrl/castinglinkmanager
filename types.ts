
export enum Gender {
  Male = 'Male',
  Female = 'Female'
}

export enum Ethnicity {
  Saudi = 'Saudi',
  ArabOther = 'Arab (Non-Saudi)',
  Asian = 'Asian',
  African = 'African',
  Caucasian = 'Caucasian',
  Other = 'Other'
}

export interface WeeklySchedule {
  monday: string;
  tuesday: string;
  wednesday: string;
  thursday: string;
  friday: string;
  saturday: string;
  sunday: string;
}

export interface Actor {
  id: string;
  fullName: string;
  phone: string;
  age: number;
  gender: Gender;
  ethnicity: Ethnicity;
  heightCm: number;
  photoUrl: string;
  rating: number; // 1-5 stars based on reliability
  notes?: string;
  unavailableDates?: string[]; // ISO Date strings (YYYY-MM-DD)
  weeklyAvailability?: WeeklySchedule;
  
  // New Fields
  nationality?: string;
  clothingSize?: string; // S, M, L, XL etc.
  pantsSize?: string;    // e.g. 32W
  shoeSize?: string;     // e.g. 42
  skinColor?: string;
  eyeColor?: string;
  
  // Gallery
  gallery?: string[];
}

export interface Producer {
  id: string;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  website?: string;
  location?: string;
  notes?: string;
  logoUrl?: string;
}

export interface ProjectRequirements {
  gender?: Gender;
  minAge?: number;
  maxAge?: number;
  ethnicity?: Ethnicity;
  keywords?: string[]; // e.g., "Beard", "Driving License"
  custom?: Record<string, string>; // Dynamic fields
}

export interface Project {
  id: string;
  title: string;
  producerCompany: string;
  producerContactName: string;
  producerPhone: string;
  locationUrl: string; // Google Maps Link
  shootDate: string;
  budgetPerActor: number;
  currency: string;
  requirements: ProjectRequirements;
  status: 'Draft' | 'Active' | 'Completed';
}

export enum BookingStatus {
  Pending = 'Pending',
  Booked = 'Booked',
  Completed = 'Completed',
  OvertimePending = 'Overtime Pending', // Crucial logic
  OvertimeApproved = 'Overtime Approved',
  Cancelled = 'Cancelled'
}

export interface Booking {
  id: string;
  projectId: string;
  actorId: string;
  status: BookingStatus;
  standardHours: number; // e.g., 6
  workedHours: number;   // actual
  baseFee: number;
  overtimeFee: number;
}
