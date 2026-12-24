"use client";

import { CheckCircle2, MessageCircle } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { bookingSchema, concerns, normalizePhone } from "@/lib/booking";
import { clinic } from "@/lib/clinic";

type Errors = Partial<Record<"name" | "phone" | "concern" | "message", string>>;

const WHATSAPP_NUMBER = "919919722227";

function buildWhatsAppUrl(details: {
  name: string;
  phone: string;
  concern: string;
  preferredDate?: string;
  message?: string;
}) {
  const lines = [
    `Hello, I would like to book an appointment at ${clinic.name}.`,
    "",
    `Name: ${details.name}`,
    `Mobile: ${details.phone}`,
    `Main concern: ${details.concern}`,
  ];

  if (details.preferredDate) {
    lines.push(`Preferred date: ${details.preferredDate}`);
  }
  if (details.message) {
    lines.push(`Notes: ${details.message}`);
  }

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function BookingForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [concern, setConcern] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [message, setMessage] = useState("");
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<Errors>({});

  const [whatsappUrl, setWhatsappUrl] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const parsed = bookingSchema.safeParse({
      name,
      phone,
      concern,
      visitType: "clinic",
      ...(preferredDate ? { preferredDate } : {}),
      ...(message.trim() ? { message } : {}),
      ...(trap ? { trap } : {}),
    });

    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          key === "name" ||
          key === "phone" ||
          key === "concern" ||
          key === "message"
        ) {
          next[key] ??= issue.message;
        }
      }
      setErrors(next);
      return;
    }

    setErrors({});

    // Silently ignore bots caught by the honeypot field.
    if (parsed.data.trap && parsed.data.trap.trim().length > 0) {
      setWhatsappUrl(clinic.whatsappHref);
      return;
    }

    const url = buildWhatsAppUrl({
      name: parsed.data.name,
      phone: normalizePhone(parsed.data.phone),
      concern: parsed.data.concern,
      preferredDate: parsed.data.preferredDate || undefined,
      message: parsed.data.message || undefined,
    });

    setWhatsappUrl(url);

    // Open synchronously in the submit gesture so browsers don't block it.
    window.open(url, "_blank", "noopener,noreferrer");

    // Non-blocking log to the API route.
    void fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
    }).catch(() => undefined);
  }

  function resetForm() {
    setName("");
    setPhone("");
    setConcern("");
    setPreferredDate("");
    setMessage("");
    setTrap("");
    setErrors({});
    setWhatsappUrl(null);
  }

  if (whatsappUrl) {
    return (
      <div
        role="status"
        className="flex h-full min-h-80 flex-col items-start justify-center gap-4 rounded-3xl bg-card p-8 shadow-soft"
      >
        <CheckCircle2 className="size-10 text-primary" aria-hidden />
        <h3 className="font-display font-bold text-2xl text-foreground">
          Submitted
        </h3>
        <p className="text-muted-foreground">
          Thank you, {name.trim()}. Your details are pre-filled in WhatsApp —
          just tap <strong>Send</strong> to request your appointment with the
          clinic.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <Button asChild className="rounded-full px-6">
            <a href={whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden /> Open WhatsApp again
            </a>
          </Button>
          <Button
            variant="outline"
            className="rounded-full px-6"
            onClick={resetForm}
          >
            Book a new appointment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="grid gap-5 rounded-3xl bg-card p-6 shadow-soft sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="booking-name">Your name</Label>
          <Input
            id="booking-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            maxLength={80}
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name ? (
            <p className="text-sm text-destructive">{errors.name}</p>
          ) : null}
        </div>
        <div className="grid gap-2">
          <Label htmlFor="booking-phone">Mobile number</Label>
          <Input
            id="booking-phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            maxLength={20}
            placeholder="98765 43210"
            aria-invalid={errors.phone ? true : undefined}
          />
          {errors.phone ? (
            <p className="text-sm text-destructive">{errors.phone}</p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="booking-concern">Main concern</Label>
          <Select value={concern} onValueChange={setConcern}>
            <SelectTrigger
              id="booking-concern"
              aria-invalid={errors.concern ? true : undefined}
            >
              <SelectValue placeholder="Choose one" />
            </SelectTrigger>
            <SelectContent>
              {concerns.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.concern ? (
            <p className="text-sm text-destructive">{errors.concern}</p>
          ) : null}
        </div>
        <div className="grid min-w-0 gap-2">
          <Label htmlFor="booking-date">Preferred date (optional)</Label>
          <Input
            id="booking-date"
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full min-w-0"
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="booking-message">
          Anything the doctor should know (optional)
        </Label>
        <Textarea
          id="booking-message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={600}
          rows={3}
        />
        {errors.message ? (
          <p className="text-sm text-destructive">{errors.message}</p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden>
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={trap}
            onChange={(e) => setTrap(e.target.value)}
          />
        </label>
      </div>

      <Button type="submit" size="lg" className="h-12 rounded-full">
        <MessageCircle aria-hidden /> Book appointment on WhatsApp
      </Button>
    </form>
  );
}
