import { useState, useCallback } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import {
  bookingFormSchema,
  stayDetailsSchema,
  guestInfoSchema,
  preferencesSchema,
  paymentSchema,
  type BookingFormData,
} from '@/lib/booking-schema';
import { STEP_LABELS } from '@/lib/constants';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StepIndicator } from '@/components/booking/step-indicator';
import { StayDetailsStep } from '@/components/booking/stay-details-step';
import { GuestInfoStep } from '@/components/booking/guest-info-step';
import { PreferencesStep } from '@/components/booking/preferences-step';
import { PaymentStep } from '@/components/booking/payment-step';
import { BookingConfirmation } from '@/components/booking/booking-confirmation';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  HotelIcon,
  LoaderIcon,
} from 'lucide-react';

// ── Per-step schema map for partial validation ──────────────────────────────

const STEP_SCHEMAS = [
  z.object({ stayDetails: stayDetailsSchema }),
  z.object({ guestInfo: guestInfoSchema }),
  z.object({ preferences: preferencesSchema }),
  z.object({ payment: paymentSchema }),
] as const;

// ── Default values for every field ──────────────────────────────────────────

const DEFAULT_VALUES: BookingFormData = {
  stayDetails: {
    checkIn: '',
    checkOut: '',
    roomType: 'standard',
    numberOfRooms: 1,
    occasion: 'none',
    occasionDetails: '',
  },
  guestInfo: {
    primaryGuest: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      nationality: '',
    },
    additionalGuests: [],
    emergencyContact: { name: '', phone: '', relationship: '' },
  },
  preferences: {
    mealPlan: 'none',
    bedPreference: 'king',
    smokingRoom: false,
    highFloor: false,
    accessibilityNeeded: false,
    accessibilityDetails: '',
    addons: [],
    airportTransferDetails: { flightNumber: '', arrivalTime: '' },
  },
  payment: {
    payment: {
      paymentMethod: 'credit_card',
      cardholderName: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    },
    promoCode: '',
    specialRequests: '',
    termsAccepted: true as const,
    marketingConsent: false,
  },
};

// ── Step components array ───────────────────────────────────────────────────

const STEP_COMPONENTS = [
  StayDetailsStep,
  GuestInfoStep,
  PreferencesStep,
  PaymentStep,
] as const;

// ─── Main Booking Form ──────────────────────────────────────────────────────

export function BookingForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [submittedData, setSubmittedData] = useState<BookingFormData | null>(
    null,
  );
  const [showConfirmation, setShowConfirmation] = useState(false);

  const methods = useForm<BookingFormData>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: 'onTouched', // validate on blur, re-validate on change
  });

  const {
    handleSubmit,
    trigger,
    getValues,
    formState: { isSubmitting, errors },
  } = methods;

  // ── Step-level validation ───────────────────────────────────────────────

  const validateCurrentStep = useCallback(async () => {
    const schema = STEP_SCHEMAS[currentStep];
    const values = getValues();

    try {
      schema.parse(values);

      // Also trigger RHF's own validation for the step's fields
      const stepKeys = Object.keys(schema.shape) as Array<
        keyof BookingFormData
      >;
      const isValid = await trigger(stepKeys);

      return isValid;
    } catch {
      // Trigger validation to show errors in the UI
      const stepKeys = Object.keys(schema.shape) as Array<
        keyof BookingFormData
      >;
      await trigger(stepKeys);
      return false;
    }
  }, [currentStep, getValues, trigger]);

  // ── Navigation ──────────────────────────────────────────────────────────

  const goNext = useCallback(async () => {
    const valid = await validateCurrentStep();
    if (!valid) return;

    setCompletedSteps((prev) =>
      prev.includes(currentStep) ? prev : [...prev, currentStep],
    );
    setCurrentStep((prev) => Math.min(prev + 1, STEP_LABELS.length - 1));
  }, [currentStep, validateCurrentStep]);

  const goBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  }, []);

  // ── Submit ──────────────────────────────────────────────────────────────

  const onSubmit = async (data: BookingFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Booking submitted:', data);
    setSubmittedData(data);
    setShowConfirmation(true);
  };

  const onError = (formErrors: typeof errors) => {
    console.log('Validation errors:', formErrors);
  };

  // ── Reset after confirmation ────────────────────────────────────────────

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    setSubmittedData(null);
    setCurrentStep(0);
    setCompletedSteps([]);
    methods.reset(DEFAULT_VALUES);
  };

  // ── Render ──────────────────────────────────────────────────────────────

  const isLastStep = currentStep === STEP_LABELS.length - 1;
  const isFirstStep = currentStep === 0;
  const StepComponent = STEP_COMPONENTS[currentStep];

  // Count errors for current step
  const stepErrorCount = (() => {
    const stepKey = (
      ['stayDetails', 'guestInfo', 'preferences', 'payment'] as const
    )[currentStep];
    const stepErrors = errors[stepKey];
    if (!stepErrors) return 0;
    const countErrors = (obj: object): number => {
      let count = 0;
      for (const val of Object.values(obj)) {
        if (val?.message) count++;
        else if (typeof val === 'object' && val !== null)
          count += countErrors(val);
      }
      return count;
    };
    return countErrors(stepErrors);
  })();

  return (
    <>
      <Card className="w-full max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <HotelIcon className="size-5 text-primary" />
              <CardTitle className="text-lg">Hotel Booking</CardTitle>
            </div>
            <Badge variant="outline">
              Step {currentStep + 1} of {STEP_LABELS.length}
            </Badge>
          </div>
          <CardDescription>
            Complete all steps to finalize your reservation
          </CardDescription>

          <div className="pt-2">
            <StepIndicator
              currentStep={currentStep}
              completedSteps={completedSteps}
            />
          </div>
        </CardHeader>

        <CardContent>
          <FormProvider {...methods}>
            <form
              id="booking-form"
              onSubmit={handleSubmit(onSubmit, onError)}
              noValidate
            >
              {/* ── Step title ─── */}
              <div className="mb-4 flex items-center gap-2">
                <h2 className="text-base font-semibold">
                  {STEP_LABELS[currentStep]}
                </h2>
                {stepErrorCount > 0 && (
                  <Badge variant="destructive">
                    {stepErrorCount} error{stepErrorCount > 1 ? 's' : ''}
                  </Badge>
                )}
              </div>

              {/* ── Active step component ─── */}
              <StepComponent />
            </form>
          </FormProvider>
        </CardContent>

        <CardFooter className="flex justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={isFirstStep}
          >
            <ArrowLeftIcon className="size-4" data-icon="inline-start" />
            Back
          </Button>

          <div className="flex items-center gap-2">
            {methods.formState.isDirty && (
              <span className="text-xs text-muted-foreground">
                Unsaved changes
              </span>
            )}

            {isLastStep ? (
              <Button type="submit" form="booking-form" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <LoaderIcon
                      className="size-4 animate-spin"
                      data-icon="inline-start"
                    />
                    Submitting...
                  </>
                ) : (
                  'Confirm Booking'
                )}
              </Button>
            ) : (
              <Button type="button" onClick={goNext}>
                Next
                <ArrowRightIcon className="size-4" data-icon="inline-end" />
              </Button>
            )}
          </div>
        </CardFooter>
      </Card>

      <BookingConfirmation
        open={showConfirmation}
        onClose={handleCloseConfirmation}
        data={submittedData}
      />
    </>
  );
}
