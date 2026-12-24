import { NextResponse } from "next/server";
import { bookingSchema, normalizePhone } from "@/lib/booking";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = bookingSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check the highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    // Honeypot check: silently succeed for bots.
    if (parsed.data.trap && parsed.data.trap.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const booking = {
      name: parsed.data.name,
      phone: normalizePhone(parsed.data.phone),
      concern: parsed.data.concern,
      visitType: parsed.data.visitType,
      preferredDate: parsed.data.preferredDate || null,
      message: parsed.data.message || null,
      createdAt: new Date().toISOString(),
    };

    // TODO: Persist to database (e.g., Drizzle/Postgres/Supabase) and send email notification.
    console.info("[booking-request]", booking);

    return NextResponse.json({ ok: true, booking });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not submit your request. Please try again." },
      { status: 500 }
    );
  }
}
