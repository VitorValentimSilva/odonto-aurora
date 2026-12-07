"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import Link from "next/link";
import { useId, useMemo } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { useSite } from "@/components/site-provider";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import type { ClientSite } from "@/config/client-site";
import { buildWhatsAppMessage } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/links";
import { privacyPath } from "@/lib/paths";
import { formatBrazilianPhone, isValidBrazilianPhone } from "@/lib/phone";
import { cn } from "@/lib/utils";

type FormCopy = ClientSite["booking"]["form"];

// * Shared look of every booking form field (Input, NativeSelect, Textarea).
const fieldClassName = "rounded-xl bg-background px-4 text-base md:text-base";

/** Validation schema using the current language's messages. */
function makeSchema(copy: FormCopy) {
  const treatmentValues = copy.treatment.options.map((o) => o.value);
  const periodValues = copy.period.options.map((o) => o.value);

  return z.object({
    name: z
      .string()
      .trim()
      .min(3, copy.errors.nameMin)
      .max(80, copy.errors.nameMax),
    phone: z.string().refine(isValidBrazilianPhone, copy.errors.phone),
    treatment: z
      .string()
      .refine((v) => treatmentValues.includes(v), copy.errors.treatment),
    period: z
      .string()
      .refine((v) => periodValues.includes(v), copy.errors.period),
    message: z.string().trim().max(500, copy.errors.messageMax),
  });
}

type BookingValues = z.infer<ReturnType<typeof makeSchema>>;

const labelOf = (options: { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

export function BookingForm() {
  const site = useSite();
  const copy = site.booking.form;
  const baseId = useId();
  const schema = useMemo(() => makeSchema(copy), [copy]);
  const form = useForm<BookingValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      phone: "",
      treatment: "",
      period: "",
      message: "",
    },
    mode: "onTouched",
  });

  function onSubmit(values: BookingValues) {
    const text = buildWhatsAppMessage(copy.whatsappMessage, {
      name: values.name,
      phone: values.phone,
      treatment: labelOf(copy.treatment.options, values.treatment),
      period: labelOf(copy.period.options, values.period),
      message: values.message || undefined,
    });
    const url = buildWhatsAppUrl(site, text);
    const win = window.open(url, "_blank");

    if (win) win.opener = null;
    else window.location.assign(url);

    toast.success(copy.toast.title, { description: copy.toast.description });

    form.reset();
  }

  const ids = {
    name: `${baseId}-name`,
    phone: `${baseId}-phone`,
    treatment: `${baseId}-treatment`,
    period: `${baseId}-period`,
    message: `${baseId}-message`,
  } satisfies Record<keyof BookingValues, string>;
  const errorId = (name: keyof BookingValues) => `${ids[name]}-error`;

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      noValidate
      className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      data-testid="booking-form"
    >
      <Controller
        control={form.control}
        name="name"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
            <FieldLabel htmlFor={ids.name}>{copy.name.label}</FieldLabel>

            <Input
              id={ids.name}
              autoComplete="name"
              placeholder={copy.name.placeholder}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? errorId("name") : undefined
              }
              className={cn("h-12", fieldClassName)}
              {...field}
            />

            <FieldError id={errorId("name")} errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="phone"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={ids.phone}>{copy.phone.label}</FieldLabel>

            <Input
              id={ids.phone}
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder={copy.phone.placeholder}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? errorId("phone") : undefined
              }
              className={cn("h-12", fieldClassName)}
              {...field}
              onChange={(e) =>
                field.onChange(formatBrazilianPhone(e.target.value))
              }
            />

            <FieldError id={errorId("phone")} errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="treatment"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={ids.treatment}>
              {copy.treatment.label}
            </FieldLabel>

            <NativeSelect
              id={ids.treatment}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? errorId("treatment") : undefined
              }
              data-placeholder={field.value === "" || undefined}
              className={cn(
                "h-12 pr-10 data-placeholder:text-muted-foreground",
                fieldClassName,
              )}
              {...field}
            >
              <NativeSelectOption value="" disabled>
                {copy.treatment.placeholder}
              </NativeSelectOption>

              {copy.treatment.options.map((o) => (
                <NativeSelectOption key={o.value} value={o.value}>
                  {o.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>

            <FieldError id={errorId("treatment")} errors={[fieldState.error]} />
          </Field>
        )}
      />

      <Controller
        control={form.control}
        name="period"
        render={({ field, fieldState }) => (
          <FieldSet
            data-invalid={fieldState.invalid}
            aria-describedby={
              fieldState.invalid ? errorId("period") : undefined
            }
            className="gap-2 sm:col-span-2"
          >
            <FieldLegend
              variant="label"
              className="mb-0 data-[invalid=true]:text-destructive"
              data-invalid={fieldState.invalid}
            >
              {copy.period.label}
            </FieldLegend>

            <div className="grid grid-cols-3 gap-2">
              {copy.period.options.map((o) => {
                const checked = field.value === o.value;

                return (
                  <label
                    key={o.value}
                    className={cn(
                      "flex h-12 cursor-pointer items-center justify-center rounded-xl border bg-background text-sm font-medium transition-colors has-focus-visible:ring-[3px] has-focus-visible:ring-ring/50",
                      checked
                        ? "border-primary bg-secondary text-secondary-foreground"
                        : "hover:bg-muted",
                      fieldState.invalid && !checked && "border-destructive/60",
                    )}
                  >
                    <input
                      type="radio"
                      name={field.name}
                      value={o.value}
                      checked={checked}
                      onChange={() => field.onChange(o.value)}
                      onBlur={field.onBlur}
                      ref={
                        o.value === copy.period.options[0]?.value
                          ? field.ref
                          : undefined
                      }
                      className="sr-only"
                    />
                    {o.label}
                  </label>
                );
              })}
            </div>

            <FieldError id={errorId("period")} errors={[fieldState.error]} />
          </FieldSet>
        )}
      />

      <Controller
        control={form.control}
        name="message"
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid} className="sm:col-span-2">
            <FieldLabel htmlFor={ids.message}>{copy.message.label}</FieldLabel>

            <Textarea
              id={ids.message}
              rows={4}
              placeholder={copy.message.placeholder}
              aria-invalid={fieldState.invalid}
              aria-describedby={
                fieldState.invalid ? errorId("message") : undefined
              }
              className={cn("min-h-28 py-3", fieldClassName)}
              {...field}
            />

            <FieldError id={errorId("message")} errors={[fieldState.error]} />
          </Field>
        )}
      />

      <div className="flex flex-col gap-3 sm:col-span-2">
        <Button
          type="submit"
          size="xl"
          className="w-full shadow-lift"
          disabled={form.formState.isSubmitting}
        >
          <Send aria-hidden="true" />

          {copy.submit}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          {copy.privacy}{" "}
          <Link
            prefetch={false}
            data-testid="privacy-link"
            href={privacyPath(site)}
            className="font-medium text-primary underline underline-offset-2"
          >
            {site.privacy.linkLabel}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
