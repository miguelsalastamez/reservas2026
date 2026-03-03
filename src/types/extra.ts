export type ChargingMethod = 
  | 'PER_PERSON' 
  | 'PER_BOOKING' 
  | 'PER_DAY' 
  | 'PER_PERSON_PER_DAY' 
  | 'VARIABLE_QUANTITY';

export type DayOfWeek = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN' | 'SUN_THU';

export interface PricingRules {
  basePrice: number;
  dayOfWeekModifiers: Partial<Record<DayOfWeek, number>>;
  chargingMethod: ChargingMethod;
}

export interface ExtraVariant {
  eventType: string; // e.g., 'Boda', 'Graduación'
  title: string;
  description: string;
  gallery: string[]; // URLs or paths to optimized images
  pricingRules: PricingRules;
}

export interface Extra {
  id: string;
  providerId: string;
  category: string;
  isMandatory: boolean;
  targetVenues: string[]; // Venue IDs or ['ALL']
  supportedEventTypes: string[];
  variants: ExtraVariant[];
}

export interface Provider {
  id: string;
  name: string;
  venues: Venue[];
}

export interface Venue {
  id: string;
  name: string;
  providerId: string;
}

export interface ReservationData {
  date: Date;
  eventType: string;
  guestCount: number;
  durationInDays: number;
  selectedVenueId: string;
}
