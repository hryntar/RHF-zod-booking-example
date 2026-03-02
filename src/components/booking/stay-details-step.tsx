import { useFormContext, useWatch } from 'react-hook-form';

import type { BookingFormData } from '@/lib/booking-schema';
import { ROOM_TYPES, OCCASIONS } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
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
} from '@/components/ui/field';

export function StayDetailsStep() {
  const {
    register,
    setValue,
    formState: { errors },
    control,
  } = useFormContext<BookingFormData>();

  // useWatch re-renders only this component when these values change
  const occasion = useWatch({ control, name: 'stayDetails.occasion' });
  const checkIn = useWatch({ control, name: 'stayDetails.checkIn' });
  const checkOut = useWatch({ control, name: 'stayDetails.checkOut' });

  const nightCount =
    checkIn && checkOut
      ? Math.max(
          0,
          Math.ceil(
            (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
              (1000 * 60 * 60 * 24),
          ),
        )
      : 0;

  return (
    <FieldGroup>
      {/* ── Date range ────────────────────── */}
      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor="checkIn">Check-in Date</FieldLabel>
          <Input
            id="checkIn"
            type="date"
            aria-invalid={!!errors.stayDetails?.checkIn}
            {...register('stayDetails.checkIn')}
          />
          <FieldError>{errors.stayDetails?.checkIn?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="checkOut">Check-out Date</FieldLabel>
          <Input
            id="checkOut"
            type="date"
            aria-invalid={!!errors.stayDetails?.checkOut}
            {...register('stayDetails.checkOut')}
          />
          <FieldError>{errors.stayDetails?.checkOut?.message}</FieldError>
        </Field>
      </div>

      {nightCount > 0 && (
        <FieldDescription className="text-primary font-medium -mt-2">
          {nightCount} night{nightCount !== 1 ? 's' : ''} stay
        </FieldDescription>
      )}

      {/* ── Room type & count ─────────────── */}
      <div className="grid grid-cols-2 gap-4">
        <Field>
          <FieldLabel htmlFor="roomType">Room Type</FieldLabel>
          <Select
            value={undefined}
            onValueChange={(val) =>
              setValue(
                'stayDetails.roomType',
                val as BookingFormData['stayDetails']['roomType'],
                {
                  shouldValidate: true,
                },
              )
            }
          >
            <SelectTrigger
              id="roomType"
              className="w-full"
              aria-invalid={!!errors.stayDetails?.roomType}
            >
              <SelectValue placeholder="Select room type" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {ROOM_TYPES.map((rt) => (
                  <SelectItem key={rt.value} value={rt.value}>
                    {rt.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldError>{errors.stayDetails?.roomType?.message}</FieldError>
        </Field>

        <Field>
          <FieldLabel htmlFor="numberOfRooms">Number of Rooms</FieldLabel>
          <Input
            id="numberOfRooms"
            type="number"
            min={1}
            max={10}
            aria-invalid={!!errors.stayDetails?.numberOfRooms}
            {...register('stayDetails.numberOfRooms', { valueAsNumber: true })}
          />
          <FieldError>{errors.stayDetails?.numberOfRooms?.message}</FieldError>
        </Field>
      </div>

      {/* ── Occasion ──────────────────────── */}
      <Field>
        <FieldLabel htmlFor="occasion">Special Occasion</FieldLabel>
        <Select
          value={occasion}
          onValueChange={(val) =>
            setValue(
              'stayDetails.occasion',
              val as BookingFormData['stayDetails']['occasion'],
              {
                shouldValidate: true,
              },
            )
          }
        >
          <SelectTrigger id="occasion" className="w-full">
            <SelectValue placeholder="Any special occasion?" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {OCCASIONS.map((o) => (
                <SelectItem key={o.value} value={o.value}>
                  {o.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </Field>

      {/* Conditional: occasion detail (useWatch-driven) */}
      {occasion && occasion !== 'none' && (
        <Field>
          <FieldLabel htmlFor="occasionDetails">
            Tell us more about your {occasion}
          </FieldLabel>
          <Textarea
            id="occasionDetails"
            placeholder={`Any special arrangements for your ${occasion}?`}
            aria-invalid={!!errors.stayDetails?.occasionDetails}
            {...register('stayDetails.occasionDetails')}
          />
          <FieldError>
            {errors.stayDetails?.occasionDetails?.message}
          </FieldError>
        </Field>
      )}
    </FieldGroup>
  );
}
