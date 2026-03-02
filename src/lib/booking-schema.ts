import { z } from 'zod';

// ─── Reusable validators ────────────────────────────────────────────────────

const requiredString = (field: string) =>
  z
    .string()
    .min(1, `${field} is required`)
    .max(200, `${field} must be under 200 characters`);

const phoneRegex = /^\+?[\d\s\-()]{7,20}$/;

const phone = (field: string) =>
  z
    .string()
    .min(1, `${field} is required`)
    .regex(phoneRegex, 'Please enter a valid phone number');

const dateString = (field: string) =>
  z
    .string()
    .min(1, `${field} is required`)
    .refine((val) => !isNaN(Date.parse(val)), {
      message: `${field} must be a valid date`,
    });

// ─── Step 1: Stay Details ───────────────────────────────────────────────────

export const stayDetailsSchema = z
  .object({
    checkIn: dateString('Check-in date').refine(
      (val) => new Date(val) >= new Date(new Date().toDateString()),
      { message: 'Check-in must be today or later' },
    ),
    checkOut: dateString('Check-out date'),
    roomType: z.enum(['standard', 'deluxe', 'suite', 'penthouse'], {
      message: 'Please select a room type',
    }),
    numberOfRooms: z
      .number({ message: 'Please enter a valid number' })
      .min(1, 'At least 1 room is required')
      .max(10, 'Maximum 10 rooms per booking'),
    occasion: z.enum([
      'none',
      'birthday',
      'anniversary',
      'honeymoon',
      'business',
    ]),
    occasionDetails: z.string().optional(),
  })
  .refine((data) => new Date(data.checkOut) > new Date(data.checkIn), {
    message: 'Check-out must be after check-in date',
    path: ['checkOut'],
  })
  .refine(
    (data) => {
      const diffDays = Math.ceil(
        (new Date(data.checkOut).getTime() - new Date(data.checkIn).getTime()) /
          (1000 * 60 * 60 * 24),
      );
      return diffDays <= 30;
    },
    {
      message: 'Maximum stay is 30 nights',
      path: ['checkOut'],
    },
  )
  .refine(
    (data) => data.occasion === 'none' || !!data.occasionDetails?.trim(),
    {
      message: 'Please provide details about your special occasion',
      path: ['occasionDetails'],
    },
  );

// ─── Step 2: Guest Information ──────────────────────────────────────────────

const additionalGuestSchema = z.object({
  firstName: requiredString('First name'),
  lastName: requiredString('Last name'),
  age: z
    .number({ message: 'Please enter a valid number' })
    .min(0, 'Age must be 0 or above')
    .max(120, 'Please enter a valid age'),
  isChild: z.boolean(),
});

export const guestInfoSchema = z.object({
  primaryGuest: z.object({
    firstName: requiredString('First name'),
    lastName: requiredString('Last name'),
    email: z.string().email('Please enter a valid email address'),
    phone: phone('Phone number'),
    nationality: requiredString('Nationality'),
  }),
  additionalGuests: z
    .array(additionalGuestSchema)
    .max(8, 'Maximum 8 additional guests'),
  emergencyContact: z.object({
    name: requiredString('Emergency contact name'),
    phone: phone('Emergency contact phone'),
    relationship: requiredString('Relationship'),
  }),
});

// ─── Step 3: Preferences & Add-ons ─────────────────────────────────────────

export const preferencesSchema = z
  .object({
    mealPlan: z.enum([
      'none',
      'breakfast',
      'half_board',
      'full_board',
      'all_inclusive',
    ]),
    bedPreference: z.enum(['king', 'queen', 'twin', 'single'], {
      message: 'Please select a bed preference',
    }),
    smokingRoom: z.boolean(),
    highFloor: z.boolean(),
    accessibilityNeeded: z.boolean(),
    accessibilityDetails: z.string().optional(),
    addons: z.array(
      z.enum([
        'airport_transfer',
        'spa_access',
        'late_checkout',
        'early_checkin',
        'parking',
        'minibar',
      ]),
    ),
    airportTransferDetails: z
      .object({
        flightNumber: z.string().optional(),
        arrivalTime: z.string().optional(),
      })
      .optional(),
  })
  .refine(
    (data) => !data.accessibilityNeeded || !!data.accessibilityDetails?.trim(),
    {
      message: 'Please specify your accessibility requirements',
      path: ['accessibilityDetails'],
    },
  )
  .refine(
    (data) =>
      !data.addons.includes('airport_transfer') ||
      !!data.airportTransferDetails?.flightNumber?.trim(),
    {
      message: 'Flight number is required for airport transfer',
      path: ['airportTransferDetails', 'flightNumber'],
    },
  )
  .refine(
    (data) =>
      !data.addons.includes('airport_transfer') ||
      !!data.airportTransferDetails?.arrivalTime?.trim(),
    {
      message: 'Arrival time is required for airport transfer',
      path: ['airportTransferDetails', 'arrivalTime'],
    },
  );

// ─── Step 4: Payment ────────────────────────────────────────────────────────

const cardPaymentSchema = z.object({
  paymentMethod: z.union([z.literal('credit_card'), z.literal('debit_card')]),
  cardholderName: requiredString('Cardholder name'),
  cardNumber: z
    .string()
    .min(1, 'Card number is required')
    .regex(/^\d{13,19}$/, 'Please enter a valid card number (digits only)'),
  expiryDate: z
    .string()
    .min(1, 'Expiry date is required')
    .regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Format: MM/YY'),
  cvv: z
    .string()
    .min(1, 'CVV is required')
    .regex(/^\d{3,4}$/, 'CVV must be 3 or 4 digits'),
});

const paypalPaymentSchema = z.object({
  paymentMethod: z.literal('paypal'),
  paypalEmail: z.string().email('Please enter a valid PayPal email'),
});

const bankTransferSchema = z.object({
  paymentMethod: z.literal('bank_transfer'),
  bankName: requiredString('Bank name'),
  accountHolder: requiredString('Account holder name'),
});

export const paymentSchema = z.object({
  payment: z.discriminatedUnion('paymentMethod', [
    cardPaymentSchema,
    paypalPaymentSchema,
    bankTransferSchema,
  ]),
  promoCode: z.string().optional(),
  specialRequests: z
    .string()
    .max(1000, 'Special requests must be under 1000 characters')
    .optional(),
  termsAccepted: z.literal(true, {
    message: 'You must accept the terms and conditions',
  }),
  marketingConsent: z.boolean(),
});

// ─── Full schema ────────────────────────────────────────────────────────────

export const bookingFormSchema = z.object({
  stayDetails: stayDetailsSchema,
  guestInfo: guestInfoSchema,
  preferences: preferencesSchema,
  payment: paymentSchema,
});

export type BookingFormData = z.infer<typeof bookingFormSchema>;
export type StayDetailsData = z.infer<typeof stayDetailsSchema>;
export type GuestInfoData = z.infer<typeof guestInfoSchema>;
export type PreferencesData = z.infer<typeof preferencesSchema>;
export type PaymentData = z.infer<typeof paymentSchema>;
