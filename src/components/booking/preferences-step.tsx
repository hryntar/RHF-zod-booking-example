import { useFormContext, useWatch } from 'react-hook-form';

import type { BookingFormData } from '@/lib/booking-schema';
import { MEAL_PLANS, BED_PREFERENCES, ADDONS } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { UtensilsIcon, BedIcon, SparklesIcon, PlaneIcon } from 'lucide-react';

export function PreferencesStep() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<BookingFormData>();

  // Watch fields to conditionally render sections
  const addons = useWatch({ control, name: 'preferences.addons' }) ?? [];
  const accessibilityNeeded = useWatch({
    control,
    name: 'preferences.accessibilityNeeded',
  });

  const hasAirportTransfer = addons.includes('airport_transfer');

  const toggleAddon = (addon: (typeof ADDONS)[number]['value']) => {
    const current = addons;
    const next = current.includes(addon)
      ? current.filter((a: string) => a !== addon)
      : [...current, addon];
    setValue('preferences.addons', next, { shouldValidate: true });
  };

  return (
    <FieldGroup>
      {/* ── Meal plan ─────────────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <UtensilsIcon className="size-4" />
          Meal Plan
        </FieldLegend>

        <Field>
          <FieldLabel htmlFor="mealPlan">Select Meal Plan</FieldLabel>
          <Select
            onValueChange={(val) =>
              setValue(
                'preferences.mealPlan',
                val as BookingFormData['preferences']['mealPlan'],
                { shouldValidate: true },
              )
            }
          >
            <SelectTrigger id="mealPlan" className="w-full">
              <SelectValue placeholder="Choose a meal plan" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {MEAL_PLANS.map((mp) => (
                  <SelectItem key={mp.value} value={mp.value}>
                    {mp.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </FieldSet>

      <Separator />

      {/* ── Room preferences ──────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <BedIcon className="size-4" />
          Room Preferences
        </FieldLegend>

        <Field>
          <FieldLabel htmlFor="bedPreference">Bed Preference</FieldLabel>
          <Select
            onValueChange={(val) =>
              setValue(
                'preferences.bedPreference',
                val as BookingFormData['preferences']['bedPreference'],
                { shouldValidate: true },
              )
            }
          >
            <SelectTrigger
              id="bedPreference"
              className="w-full"
              aria-invalid={!!errors.preferences?.bedPreference}
            >
              <SelectValue placeholder="Choose bed type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {BED_PREFERENCES.map((bp) => (
                  <SelectItem key={bp.value} value={bp.value}>
                    {bp.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError>{errors.preferences?.bedPreference?.message}</FieldError>
        </Field>

        <div className="grid grid-cols-3 gap-4">
          <Field className="flex-row items-center gap-3">
            <input
              id="smokingRoom"
              type="checkbox"
              className="size-4 rounded accent-primary"
              {...register('preferences.smokingRoom')}
            />
            <FieldLabel htmlFor="smokingRoom">Smoking</FieldLabel>
          </Field>

          <Field className="flex-row items-center gap-3">
            <input
              id="highFloor"
              type="checkbox"
              className="size-4 rounded accent-primary"
              {...register('preferences.highFloor')}
            />
            <FieldLabel htmlFor="highFloor">High Floor</FieldLabel>
          </Field>

          <Field className="flex-row items-center gap-3">
            <input
              id="accessibilityNeeded"
              type="checkbox"
              className="size-4 rounded accent-primary"
              {...register('preferences.accessibilityNeeded')}
            />
            <FieldLabel htmlFor="accessibilityNeeded">Accessible</FieldLabel>
          </Field>
        </div>

        {/* Conditional: accessibility details (useWatch-driven) */}
        {accessibilityNeeded && (
          <Field>
            <FieldLabel htmlFor="accessibilityDetails">
              Accessibility Requirements
            </FieldLabel>
            <Input
              id="accessibilityDetails"
              placeholder="e.g. Wheelchair accessible, grab bars..."
              aria-invalid={!!errors.preferences?.accessibilityDetails}
              {...register('preferences.accessibilityDetails')}
            />
            <FieldError>
              {errors.preferences?.accessibilityDetails?.message}
            </FieldError>
          </Field>
        )}
      </FieldSet>

      <Separator />

      {/* ── Add-ons ───────────────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <SparklesIcon className="size-4" />
          Add-ons & Extras
        </FieldLegend>
        <FieldDescription>
          Enhance your stay with premium services
        </FieldDescription>

        <div className="grid grid-cols-2 gap-2">
          {ADDONS.map((addon) => {
            const isSelected = addons.includes(addon.value);
            return (
              <button
                key={addon.value}
                type="button"
                onClick={() => toggleAddon(addon.value)}
                className={`flex items-center justify-between rounded-lg border p-3 text-left text-sm transition-colors ${
                  isSelected
                    ? 'border-primary bg-primary/5 text-primary'
                    : 'border-border hover:bg-muted/50'
                }`}
              >
                <span>{addon.label}</span>
                <Badge variant={isSelected ? 'default' : 'outline'}>
                  ${addon.price}
                </Badge>
              </button>
            );
          })}
        </div>
      </FieldSet>

      {/* Conditional: airport transfer details (useWatch-driven) */}
      {hasAirportTransfer && (
        <>
          <Separator />
          <FieldSet>
            <FieldLegend className="flex items-center gap-2">
              <PlaneIcon className="size-4" />
              Airport Transfer Details
            </FieldLegend>

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="flightNumber">Flight Number</FieldLabel>
                <Input
                  id="flightNumber"
                  placeholder="e.g. AA1234"
                  aria-invalid={
                    !!errors.preferences?.airportTransferDetails?.flightNumber
                  }
                  {...register(
                    'preferences.airportTransferDetails.flightNumber',
                  )}
                />
                <FieldError>
                  {
                    errors.preferences?.airportTransferDetails?.flightNumber
                      ?.message
                  }
                </FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor="arrivalTime">Arrival Time</FieldLabel>
                <Input
                  id="arrivalTime"
                  type="time"
                  aria-invalid={
                    !!errors.preferences?.airportTransferDetails?.arrivalTime
                  }
                  {...register(
                    'preferences.airportTransferDetails.arrivalTime',
                  )}
                />
                <FieldError>
                  {
                    errors.preferences?.airportTransferDetails?.arrivalTime
                      ?.message
                  }
                </FieldError>
              </Field>
            </div>
          </FieldSet>
        </>
      )}
    </FieldGroup>
  );
}
