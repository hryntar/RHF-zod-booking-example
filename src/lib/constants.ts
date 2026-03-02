export const ROOM_TYPES = [
  { value: 'standard', label: 'Standard Room' },
  { value: 'deluxe', label: 'Deluxe Room' },
  { value: 'suite', label: 'Suite' },
  { value: 'penthouse', label: 'Penthouse' },
] as const;

export const OCCASIONS = [
  { value: 'none', label: 'None' },
  { value: 'birthday', label: 'Birthday' },
  { value: 'anniversary', label: 'Anniversary' },
  { value: 'honeymoon', label: 'Honeymoon' },
  { value: 'business', label: 'Business Trip' },
] as const;

export const MEAL_PLANS = [
  { value: 'none', label: 'No Meal Plan' },
  { value: 'breakfast', label: 'Breakfast Only' },
  { value: 'half_board', label: 'Half Board' },
  { value: 'full_board', label: 'Full Board' },
  { value: 'all_inclusive', label: 'All Inclusive' },
] as const;

export const BED_PREFERENCES = [
  { value: 'king', label: 'King Bed' },
  { value: 'queen', label: 'Queen Bed' },
  { value: 'twin', label: 'Twin Beds' },
  { value: 'single', label: 'Single Bed' },
] as const;

export const PAYMENT_METHODS = [
  { value: 'credit_card', label: 'Credit Card' },
  { value: 'debit_card', label: 'Debit Card' },
  { value: 'paypal', label: 'PayPal' },
  { value: 'bank_transfer', label: 'Bank Transfer' },
] as const;

export const ADDONS = [
  { value: 'airport_transfer', label: 'Airport Transfer', price: 50 },
  { value: 'spa_access', label: 'Spa & Wellness Access', price: 35 },
  { value: 'late_checkout', label: 'Late Checkout (2 PM)', price: 25 },
  { value: 'early_checkin', label: 'Early Check-in (10 AM)', price: 25 },
  { value: 'parking', label: 'Parking Spot', price: 15 },
  { value: 'minibar', label: 'Premium Minibar', price: 20 },
] as const;

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Germany',
  'France',
  'Japan',
  'Australia',
  'Brazil',
  'India',
  'China',
  'South Korea',
  'Mexico',
  'Italy',
  'Spain',
  'Netherlands',
  'Sweden',
  'Norway',
  'Switzerland',
  'Poland',
  'Ukraine',
  'Turkey',
  'Argentina',
  'South Africa',
  'New Zealand',
  'Singapore',
] as const;

export const STEP_LABELS = [
  'Stay Details',
  'Guest Info',
  'Preferences',
  'Payment',
] as const;
