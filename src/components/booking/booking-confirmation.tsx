import {
  ROOM_TYPES,
  OCCASIONS,
  MEAL_PLANS,
  BED_PREFERENCES,
  PAYMENT_METHODS,
  ADDONS,
} from '@/lib/constants';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  CalendarIcon,
  UserIcon,
  SettingsIcon,
  CreditCardIcon,
  CheckCircleIcon,
} from 'lucide-react';
import type { BookingFormData } from '@/lib/booking-schema';

interface BookingConfirmationProps {
  open: boolean;
  onClose: () => void;
  data: BookingFormData | null;
}

function SectionTitle({
  icon: Icon,
  children,
}: {
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
      <Icon className="size-4 text-primary" />
      {children}
    </h3>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  if (!value) return null;
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right">{value}</span>
    </div>
  );
}

const getLabel = <T extends { value: string; label: string }>(
  items: readonly T[],
  value: string,
) => items.find((i) => i.value === value)?.label ?? value;

export function BookingConfirmation({
  open,
  onClose,
  data,
}: BookingConfirmationProps) {
  if (!data) return null;

  const { stayDetails, guestInfo, preferences, payment } = data;

  const nights = Math.ceil(
    (new Date(stayDetails.checkOut).getTime() -
      new Date(stayDetails.checkIn).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  return (
    <AlertDialog open={open} onOpenChange={(o) => !o && onClose()}>
      <AlertDialogContent size="default" className="max-w-lg sm:max-w-lg">
        <AlertDialogHeader>
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10">
            <CheckCircleIcon className="size-6 text-primary" />
          </div>
          <AlertDialogTitle>Booking Confirmed!</AlertDialogTitle>
          <AlertDialogDescription>
            Your hotel booking has been successfully submitted. Here's a summary
            of your reservation.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <div className="max-h-80 space-y-4 overflow-y-auto text-sm">
          {/* ── Stay Details ─── */}
          <section className="space-y-2">
            <SectionTitle icon={CalendarIcon}>Stay Details</SectionTitle>
            <InfoRow label="Check-in" value={stayDetails.checkIn} />
            <InfoRow label="Check-out" value={stayDetails.checkOut} />
            <InfoRow
              label="Duration"
              value={`${nights} night${nights > 1 ? 's' : ''}`}
            />
            <InfoRow
              label="Room"
              value={getLabel(ROOM_TYPES, stayDetails.roomType)}
            />
            <InfoRow label="Rooms" value={stayDetails.numberOfRooms} />
            {stayDetails.occasion !== 'none' && (
              <InfoRow
                label="Occasion"
                value={getLabel(OCCASIONS, stayDetails.occasion)}
              />
            )}
          </section>

          <Separator />

          {/* ── Guest Info ──── */}
          <section className="space-y-2">
            <SectionTitle icon={UserIcon}>Guest Information</SectionTitle>
            <InfoRow
              label="Primary Guest"
              value={`${guestInfo.primaryGuest.firstName} ${guestInfo.primaryGuest.lastName}`}
            />
            <InfoRow label="Email" value={guestInfo.primaryGuest.email} />
            <InfoRow label="Phone" value={guestInfo.primaryGuest.phone} />
            {guestInfo.additionalGuests.length > 0 && (
              <InfoRow
                label="Additional Guests"
                value={guestInfo.additionalGuests
                  .map(
                    (g: { firstName: string; lastName: string }) =>
                      `${g.firstName} ${g.lastName}`,
                  )
                  .join(', ')}
              />
            )}
          </section>

          <Separator />

          {/* ── Preferences ─── */}
          <section className="space-y-2">
            <SectionTitle icon={SettingsIcon}>Preferences</SectionTitle>
            <InfoRow
              label="Meal Plan"
              value={getLabel(MEAL_PLANS, preferences.mealPlan)}
            />
            <InfoRow
              label="Bed"
              value={getLabel(BED_PREFERENCES, preferences.bedPreference)}
            />
            {preferences.addons.length > 0 && (
              <div className="flex flex-wrap gap-1 pt-1">
                {preferences.addons.map((a: string) => (
                  <Badge key={a} variant="secondary">
                    {getLabel(ADDONS, a)}
                  </Badge>
                ))}
              </div>
            )}
          </section>

          <Separator />

          {/* ── Payment ────── */}
          <section className="space-y-2">
            <SectionTitle icon={CreditCardIcon}>Payment</SectionTitle>
            <InfoRow
              label="Method"
              value={getLabel(PAYMENT_METHODS, payment.payment.paymentMethod)}
            />
            {payment.promoCode && (
              <InfoRow label="Promo" value={payment.promoCode} />
            )}
          </section>
        </div>

        <AlertDialogFooter>
          <AlertDialogAction onClick={onClose}>Close</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
