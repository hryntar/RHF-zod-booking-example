import { useFormContext, useFieldArray } from 'react-hook-form';

import type { BookingFormData } from '@/lib/booking-schema';
import { COUNTRIES } from '@/lib/constants';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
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
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  FieldLegend,
} from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { PlusIcon, Trash2Icon, UserIcon, ShieldIcon } from 'lucide-react';

export function GuestInfoStep() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<BookingFormData>();

  // ── Dynamic guest array via useFieldArray ──
  const { fields, append, remove } = useFieldArray({
    control,
    name: 'guestInfo.additionalGuests',
  });

  const addGuest = () => {
    append({ firstName: '', lastName: '', age: 18, isChild: false });
  };

  return (
    <FieldGroup>
      {/* ── Primary guest ──────────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <UserIcon className="size-4" />
          Primary Guest
        </FieldLegend>

        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="primaryFirstName">First Name</FieldLabel>
            <Input
              id="primaryFirstName"
              placeholder="John"
              aria-invalid={!!errors.guestInfo?.primaryGuest?.firstName}
              {...register('guestInfo.primaryGuest.firstName')}
            />
            <FieldError>
              {errors.guestInfo?.primaryGuest?.firstName?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="primaryLastName">Last Name</FieldLabel>
            <Input
              id="primaryLastName"
              placeholder="Doe"
              aria-invalid={!!errors.guestInfo?.primaryGuest?.lastName}
              {...register('guestInfo.primaryGuest.lastName')}
            />
            <FieldError>
              {errors.guestInfo?.primaryGuest?.lastName?.message}
            </FieldError>
          </Field>
        </div>

        <Field>
          <FieldLabel htmlFor="primaryEmail">Email</FieldLabel>
          <Input
            id="primaryEmail"
            type="email"
            placeholder="john@example.com"
            aria-invalid={!!errors.guestInfo?.primaryGuest?.email}
            {...register('guestInfo.primaryGuest.email')}
          />
          <FieldError>
            {errors.guestInfo?.primaryGuest?.email?.message}
          </FieldError>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="primaryPhone">Phone</FieldLabel>
            <Input
              id="primaryPhone"
              type="tel"
              placeholder="+1 234 567 8900"
              aria-invalid={!!errors.guestInfo?.primaryGuest?.phone}
              {...register('guestInfo.primaryGuest.phone')}
            />
            <FieldError>
              {errors.guestInfo?.primaryGuest?.phone?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="nationality">Nationality</FieldLabel>
            <Select
              onValueChange={(val) =>
                setValue('guestInfo.primaryGuest.nationality', val, {
                  shouldValidate: true,
                })
              }
            >
              <SelectTrigger
                id="nationality"
                className="w-full"
                aria-invalid={!!errors.guestInfo?.primaryGuest?.nationality}
              >
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {COUNTRIES.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
            <FieldError>
              {errors.guestInfo?.primaryGuest?.nationality?.message}
            </FieldError>
          </Field>
        </div>
      </FieldSet>

      <Separator />

      {/* ── Additional guests (useFieldArray) ── */}
      <FieldSet>
        <div className="flex items-center justify-between">
          <FieldLegend className="flex items-center gap-2 mb-0">
            Additional Guests
            {fields.length > 0 && (
              <Badge variant="secondary">{fields.length}</Badge>
            )}
          </FieldLegend>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addGuest}
            disabled={fields.length >= 8}
          >
            <PlusIcon className="size-3.5" data-icon="inline-start" />
            Add Guest
          </Button>
        </div>

        {fields.length === 0 && (
          <p className="text-sm text-muted-foreground py-2 text-center border border-dashed rounded-lg">
            No additional guests added yet
          </p>
        )}

        {fields.map((field, index) => (
          <div
            key={field.id}
            className="space-y-3 rounded-lg border bg-muted/30 p-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-muted-foreground">
                Guest {index + 1}
              </span>
              <Button
                type="button"
                variant="destructive"
                size="icon-xs"
                onClick={() => remove(index)}
              >
                <Trash2Icon />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor={`guest-${index}-firstName`}>
                  First Name
                </FieldLabel>
                <Input
                  id={`guest-${index}-firstName`}
                  placeholder="Jane"
                  aria-invalid={
                    !!errors.guestInfo?.additionalGuests?.[index]?.firstName
                  }
                  {...register(`guestInfo.additionalGuests.${index}.firstName`)}
                />
                <FieldError>
                  {
                    errors.guestInfo?.additionalGuests?.[index]?.firstName
                      ?.message
                  }
                </FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor={`guest-${index}-lastName`}>
                  Last Name
                </FieldLabel>
                <Input
                  id={`guest-${index}-lastName`}
                  placeholder="Doe"
                  aria-invalid={
                    !!errors.guestInfo?.additionalGuests?.[index]?.lastName
                  }
                  {...register(`guestInfo.additionalGuests.${index}.lastName`)}
                />
                <FieldError>
                  {
                    errors.guestInfo?.additionalGuests?.[index]?.lastName
                      ?.message
                  }
                </FieldError>
              </Field>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field>
                <FieldLabel htmlFor={`guest-${index}-age`}>Age</FieldLabel>
                <Input
                  id={`guest-${index}-age`}
                  type="number"
                  min={0}
                  max={120}
                  aria-invalid={
                    !!errors.guestInfo?.additionalGuests?.[index]?.age
                  }
                  {...register(`guestInfo.additionalGuests.${index}.age`, {
                    valueAsNumber: true,
                  })}
                />
                <FieldError>
                  {errors.guestInfo?.additionalGuests?.[index]?.age?.message}
                </FieldError>
              </Field>

              <Field className="flex-row items-end pb-1.5 gap-3">
                <input
                  id={`guest-${index}-isChild`}
                  type="checkbox"
                  className="size-4 rounded accent-primary"
                  {...register(`guestInfo.additionalGuests.${index}.isChild`)}
                />
                <FieldLabel htmlFor={`guest-${index}-isChild`}>
                  Child (under 12)
                </FieldLabel>
              </Field>
            </div>
          </div>
        ))}

        {errors.guestInfo?.additionalGuests?.root && (
          <FieldError>
            {errors.guestInfo.additionalGuests.root.message}
          </FieldError>
        )}
      </FieldSet>

      <Separator />

      {/* ── Emergency contact ────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <ShieldIcon className="size-4" />
          Emergency Contact
        </FieldLegend>

        <Field>
          <FieldLabel htmlFor="emergencyName">Full Name</FieldLabel>
          <Input
            id="emergencyName"
            placeholder="Contact name"
            aria-invalid={!!errors.guestInfo?.emergencyContact?.name}
            {...register('guestInfo.emergencyContact.name')}
          />
          <FieldError>
            {errors.guestInfo?.emergencyContact?.name?.message}
          </FieldError>
        </Field>

        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="emergencyPhone">Phone</FieldLabel>
            <Input
              id="emergencyPhone"
              type="tel"
              placeholder="+1 234 567 8900"
              aria-invalid={!!errors.guestInfo?.emergencyContact?.phone}
              {...register('guestInfo.emergencyContact.phone')}
            />
            <FieldError>
              {errors.guestInfo?.emergencyContact?.phone?.message}
            </FieldError>
          </Field>

          <Field>
            <FieldLabel htmlFor="emergencyRelationship">
              Relationship
            </FieldLabel>
            <Input
              id="emergencyRelationship"
              placeholder="e.g. Spouse, Parent"
              aria-invalid={!!errors.guestInfo?.emergencyContact?.relationship}
              {...register('guestInfo.emergencyContact.relationship')}
            />
            <FieldError>
              {errors.guestInfo?.emergencyContact?.relationship?.message}
            </FieldError>
          </Field>
        </div>
      </FieldSet>
    </FieldGroup>
  );
}
