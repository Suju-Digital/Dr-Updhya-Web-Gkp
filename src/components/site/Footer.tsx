import {
  Facebook,
  Instagram,
  MapPin,
  MessageCircle,
  Youtube,
} from "lucide-react";
import { navItems } from "@/data/clinic-content";
import { clinic } from "@/lib/clinic";

const socialLinks = [
  { href: clinic.socials.instagram, label: "Instagram", icon: Instagram },
  { href: clinic.socials.facebook, label: "Facebook", icon: Facebook },
  { href: clinic.socials.youtube, label: "YouTube", icon: Youtube },
  { href: clinic.whatsappHref, label: "WhatsApp", icon: MessageCircle },
  { href: clinic.mapsHref, label: "Google Maps", icon: MapPin },
];

const serviceLinks = [
  "Hair fall treatment",
  "Thinning & baldness",
  "Hair loss in women",
  "Dandruff & scalp care",
  "Pimples treatment",
  "Vitiligo",
];

export function Footer() {
  return (
    <footer className="bg-brand-deep text-brand-deep-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-16">
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.75fr_0.9fr_1.1fr] lg:gap-10">
          <div>
            <p className="font-display text-xl font-bold tracking-tight sm:text-2xl">
              {clinic.name}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-brand-deep-foreground/75">
              Hair, scalp and skin clinic in Taramandal, Gorakhpur. In-person
              consultations with Dr. Vaibhaw Upadhyay.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {socialLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-brand-deep-foreground/20 text-brand-deep-foreground/85 transition-colors hover:border-brand-deep-foreground/50 hover:bg-brand-deep-foreground/10 hover:text-brand-deep-foreground"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-deep-foreground/65">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-deep-foreground/85">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="underline-offset-4 transition-colors hover:text-brand-deep-foreground hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#book"
                  className="underline-offset-4 transition-colors hover:text-brand-deep-foreground hover:underline"
                >
                  Book appointment
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-deep-foreground/65">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-deep-foreground/85">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <a
                    href="#concerns"
                    className="underline-offset-4 hover:underline"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-deep-foreground/65">
              Clinic &amp; hours
            </h3>
            <div className="mt-4 space-y-3 text-sm text-brand-deep-foreground/85">
              <p className="leading-relaxed">
                Buddha Vihar, near Vardayani Hospital, Buddh Vihar Part A,
                Taramandal, Gorakhpur, UP 273016
              </p>
              <p>
                Mon – Sat, 10:00 AM – 7:00 PM
                <br />
                <span className="text-brand-deep-foreground/65">
                  {clinic.closed}
                </span>
              </p>
              <a
                href={clinic.phoneHref}
                className="inline-block font-semibold text-brand-deep-foreground underline-offset-4 hover:underline"
              >
                {clinic.phoneDisplay}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-brand-deep-foreground/15 pt-6 text-xs text-brand-deep-foreground/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>
            Taramandal, {clinic.city} · Rated {clinic.rating}★ (
            {clinic.reviewCount} Google reviews)
          </p>
        </div>
      </div>
    </footer>
  );
}
