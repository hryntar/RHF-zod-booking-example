import { useFormContext, useWatch } from 'react-hook-form';

import type { BookingFormData } from '@/lib/booking-schema';
import { PAYMENT_METHODS } from '@/lib/constants';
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
  FieldSet,
  FieldLegend,
} from '@/components/ui/field';
import { Separator } from '@/components/ui/separator';
import { CreditCardIcon, TagIcon, MessageSquareIcon } from 'lucide-react';

export function PaymentStep() {
  const {
    register,
    setValue,
    control,
    formState: { errors },
  } = useFormContext<BookingFormData>();

  // Discriminated union: render different fields based on payment method
  const paymentMethod = useWatch({
    control,
    name: 'payment.payment.paymentMethod',
  });

  return (
    <FieldGroup>
      {/* ── Payment method ────────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <CreditCardIcon className="size-4" />
          Payment Method
        </FieldLegend>

        <Field>
          <FieldLabel htmlFor="paymentMethod">Method</FieldLabel>
          <Select
            value={paymentMethod}
            onValueChange={(val) => {
              setValue(
                'payment.payment.paymentMethod',
                val as BookingFormData['payment']['payment']['paymentMethod'],
                { shouldValidate: true },
              );
            }}
          >
            <SelectTrigger id="paymentMethod" className="w-full">
              <SelectValue placeholder="Choose payment method" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {PAYMENT_METHODS.map((pm) => (
                  <SelectItem key={pm.value} value={pm.value}>
                    {pm.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        {/* ── Credit / Debit Card fields ───── */}
        {(paymentMethod === 'credit_card' ||
          paymentMethod === 'debit_card') && (
          <>
            <Field>
              <FieldLabel htmlFor="cardholderName">Cardholder Name</FieldLabel>
              <Input
                id="cardholderName"
                placeholder="Name on card"
                aria-invalid={
                  !!(
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.cardholderName
                }
                {...register('payment.payment.cardholderName' as const)}
              />
              <FieldError>
                {
                  (
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.cardholderName?.message
                }
              </FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="cardNumber">Card Number</FieldLabel>
              <Input
                id="cardNumber"
                placeholder="1234567890123456"
                maxLength={19}
                aria-invalid={
                  !!(
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.cardNumber
                }
                {...register('payment.payment.cardNumber' as const)}
              />
              <FieldError>
                {
                  (
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.cardNumber?.message
                }
              </FieldError>
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field>
                <FieldLabel htmlFor="expiryDate">Expiry Date</FieldLabel>
                <Input
                  id="expiryDate"
                  placeholder="MM/YY"
                  maxLength={5}
                  aria-invalid={
                    !!(
                      errors.payment?.payment as
                        | Record<string, { message?: string }>
                        | undefined
                    )?.expiryDate
                  }
                  {...register('payment.payment.expiryDate' as const)}
                />
                <FieldError>
                  {
                    (
                      errors.payment?.payment as
                        | Record<string, { message?: string }>
                        | undefined
                    )?.expiryDate?.message
                  }
                </FieldError>
              </Field>

              <Field>
                <FieldLabel htmlFor="cvv">CVV</FieldLabel>
                <Input
                  id="cvv"
                  type="password"
                  placeholder="•••"
                  maxLength={4}
                  aria-invalid={
                    !!(
                      errors.payment?.payment as
                        | Record<string, { message?: string }>
                        | undefined
                    )?.cvv
                  }
                  {...register('payment.payment.cvv' as const)}
                />
                <FieldError>
                  {
                    (
                      errors.payment?.payment as
                        | Record<string, { message?: string }>
                        | undefined
                    )?.cvv?.message
                  }
                </FieldError>
              </Field>
            </div>
          </>
        )}

        {/* ── PayPal fields ────────────────── */}
        {paymentMethod === 'paypal' && (
          <Field>
            <FieldLabel htmlFor="paypalEmail">PayPal Email</FieldLabel>
            <Input
              id="paypalEmail"
              type="email"
              placeholder="your@paypal.com"
              aria-invalid={
                !!(
                  errors.payment?.payment as
                    | Record<string, { message?: string }>
                    | undefined
                )?.paypalEmail
              }
              {...register('payment.payment.paypalEmail' as const)}
            />
            <FieldError>
              {
                (
                  errors.payment?.payment as
                    | Record<string, { message?: string }>
                    | undefined
                )?.paypalEmail?.message
              }
            </FieldError>
          </Field>
        )}

        {/* ── Bank transfer fields ─────────── */}
        {paymentMethod === 'bank_transfer' && (
          <>
            <Field>
              <FieldLabel htmlFor="bankName">Bank Name</FieldLabel>
              <Input
                id="bankName"
                placeholder="Your bank"
                aria-invalid={
                  !!(
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.bankName
                }
                {...register('payment.payment.bankName' as const)}
              />
              <FieldError>
                {
                  (
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.bankName?.message
                }
              </FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="accountHolder">Account Holder</FieldLabel>
              <Input
                id="accountHolder"
                placeholder="Account holder name"
                aria-invalid={
                  !!(
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.accountHolder
                }
                {...register('payment.payment.accountHolder' as const)}
              />
              <FieldError>
                {
                  (
                    errors.payment?.payment as
                      | Record<string, { message?: string }>
                      | undefined
                  )?.accountHolder?.message
                }
              </FieldError>
            </Field>
          </>
        )}
      </FieldSet>

      <Separator />

      {/* ── Promo code ────────────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <TagIcon className="size-4" />
          Promo Code
        </FieldLegend>

        <Field>
          <Input
            id="promoCode"
            placeholder="Enter promo code (optional)"
            {...register('payment.promoCode')}
          />
          <FieldDescription>
            Have a promotional code? Enter it here for a discount.
          </FieldDescription>
        </Field>
      </FieldSet>

      <Separator />

      {/* ── Special requests ──────────────── */}
      <FieldSet>
        <FieldLegend className="flex items-center gap-2">
          <MessageSquareIcon className="size-4" />
          Special Requests
        </FieldLegend>

        <Field>
          <Textarea
            id="specialRequests"
            placeholder="Any special requests or notes for the hotel..."
            aria-invalid={!!errors.payment?.specialRequests}
            {...register('payment.specialRequests')}
          />
          <FieldError>{errors.payment?.specialRequests?.message}</FieldError>
        </Field>
      </FieldSet>

      <Separator />

      {/* ── Terms & marketing ─────────────── */}
      <FieldSet>
        <Field className="flex-row items-start gap-3">
          <input
            id="termsAccepted"
            type="checkbox"
            className="mt-0.5 size-4 rounded accent-primary"
            {...register('payment.termsAccepted')}
          />
          <div>
            <FieldLabel htmlFor="termsAccepted">
              I accept the Terms & Conditions
            </FieldLabel>
            <FieldDescription>
              By booking, you agree to our cancellation policy and property
              rules.
            </FieldDescription>
          </div>
        </Field>
        <FieldError>{errors.payment?.termsAccepted?.message}</FieldError>

        <Field className="flex-row items-start gap-3">
          <input
            id="marketingConsent"
            type="checkbox"
            className="mt-0.5 size-4 rounded accent-primary"
            {...register('payment.marketingConsent')}
          />
          <div>
            <FieldLabel htmlFor="marketingConsent">
              Subscribe to newsletter
            </FieldLabel>
            <FieldDescription>
              Receive exclusive deals and travel inspiration.
            </FieldDescription>
          </div>
        </Field>
      </FieldSet>
    </FieldGroup>
  );
}
