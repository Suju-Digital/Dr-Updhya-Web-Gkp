import { ClinicMap } from "@/components/site/ClinicMap";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/clinic";

export function VisitSection() {
  return (
    <section id="visit" className="bg-muted">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-8 md:grid-cols-[0.88fr_1.12fr] md:gap-12 md:py-20">
        <div className="min-w-0">
          <Eyebrow>Visit the clinic</Eyebrow>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Taramandal, Gorakhpur
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground sm:text-base">
            Buddha Vihar, near Vardayani Hospital — easy access off Taramandal
            Road.
          </p>

          <dl className="mt-7 border-t border-border sm:mt-8">
            <div className="grid grid-cols-1 gap-1 border-b border-border py-3.5 text-sm sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Hours
              </dt>
              <dd className="text-foreground">
                Mon – Sat, 10:00 AM – 7:00 PM
                <span className="block text-muted-foreground">
                  {clinic.closed}
                </span>
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-border py-3.5 text-sm sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Address
              </dt>
              <dd className="leading-relaxed text-foreground">
                Buddh Vihar Part A, Taramandal, Gorakhpur, UP 273016
              </dd>
            </div>
            <div className="grid grid-cols-1 gap-1 border-b border-border py-3.5 text-sm sm:grid-cols-[5.5rem_minmax(0,1fr)] sm:gap-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Phone
              </dt>
              <dd>
                <a
                  href={clinic.phoneHref}
                  className="font-semibold text-foreground transition-colors hover:text-primary"
                >
                  {clinic.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:items-center sm:gap-5">
            <Button
              asChild
              size="lg"
              className="h-11 w-full rounded-full px-7 text-sm sm:w-auto"
            >
              <a href={clinic.mapsHref} target="_blank" rel="noreferrer">
                Get directions
              </a>
            </Button>
            <a
              href={clinic.phoneHref}
              className="text-center text-sm font-semibold text-primary underline-offset-4 hover:underline sm:text-left"
            >
              Call clinic
            </a>
          </div>
        </div>

        <div className="relative min-w-0">
          <div
            className="pointer-events-none absolute -bottom-2 -right-2 left-3 top-3 rounded-3xl bg-brand-deep/10 sm:-bottom-3 sm:-right-3 sm:left-6 sm:top-6"
            aria-hidden
          />
          <ClinicMap />
        </div>
      </div>
    </section>
  );
}
