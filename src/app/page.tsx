import { Clock, MessageCircle, Phone, Star } from "lucide-react";

import { AutoMuteVideo } from "@/components/site/AutoMuteVideo";
import { BookingForm } from "@/components/site/BookingForm";
import { Eyebrow } from "@/components/site/Eyebrow";
import { Footer } from "@/components/site/Footer";
import { ResultsShowcase } from "@/components/site/ResultsShowcase";
import { VisitSection } from "@/components/site/VisitSection";
import { Button } from "@/components/ui/button";
import {
  careSteps,
  concernItems,
  faqItems,
  navItems,
  patientResults,
  reviewMentions,
} from "@/data/clinic-content";
import { clinic } from "@/lib/clinic";

export default function Index() {
  return (
    <div className="min-h-screen overflow-x-clip bg-background font-sans text-foreground">
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3 sm:gap-4 sm:px-8 sm:py-3.5">
          <a href="#top" className="flex min-w-0 items-center gap-2 sm:gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-secondary/70 ring-1 ring-primary/15 sm:size-11">
              <img
                src="/images/clinic-logo-mark.png?v=2"
                alt=""
                width={150}
                height={150}
                className="size-8 object-contain mix-blend-multiply sm:size-10"
              />
            </span>
            <span className="min-w-0 truncate font-display text-base font-bold sm:text-xl">
              Dr. Upadhyay <span className="text-primary">Hair Clinic</span>
            </span>
          </a>
          <div className="flex items-center gap-5 lg:gap-7">
            <nav
              aria-label="Sections"
              className="hidden items-center gap-5 md:flex lg:gap-7"
            >
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <Button
              asChild
              className="h-9 rounded-full px-4 text-sm sm:h-10 sm:px-5"
            >
              <a href="#book">Book</a>
            </Button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-12 pt-5 sm:gap-12 sm:px-8 sm:pb-16 sm:pt-7 md:grid-cols-[1.1fr_0.9fr] lg:pt-8">
          <div className="order-2 md:order-1">
            <Eyebrow>Dr. Vaibhaw Upadhyay · Hair doctor in Gorakhpur</Eyebrow>
            <h1 className="mt-4 font-display text-[2rem] leading-[1.1] font-bold tracking-tight text-balance sm:mt-5 sm:text-5xl lg:text-6xl">
              Healthy hair starts with the right care.
            </h1>
            <p className="mt-4 max-w-lg text-base text-muted-foreground sm:mt-6 sm:text-lg">
              A hair and scalp clinic in Taramandal, Gorakhpur for hair fall,
              thinning, dandruff and regrowth, with a plan customised to you.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap">
              <Button
                asChild
                size="lg"
                className="h-12 w-full rounded-full px-7 text-base sm:w-auto"
              >
                <a href="#book">Book appointment</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 w-full rounded-full px-6 text-base sm:w-auto"
              >
                <a href={clinic.phoneHref}>
                  <Phone aria-hidden /> {clinic.phoneDisplay}
                </a>
              </Button>
            </div>
            <a
              href="#reviews"
              className="mt-7 inline-flex items-center gap-2.5 text-sm text-muted-foreground sm:mt-10 sm:gap-3"
            >
              <span className="flex shrink-0 text-star" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <span>
                <strong className="font-semibold text-foreground">
                  {clinic.rating}
                </strong>{" "}
                from {clinic.reviewCount} Google reviews
              </span>
            </a>
          </div>
          <div className="relative order-1 mx-auto w-full max-w-sm md:order-2 md:max-w-none">
            <div className="absolute -inset-x-2.5 -bottom-2.5 top-8 rounded-3xl bg-secondary sm:-inset-x-4 sm:-bottom-4 sm:top-10" />
            <img
              src="/images/dr-upadhyay-clinic.jpg"
              alt="Dr. Vaibhaw Upadhyay, dermatologist, at his desk in the clinic"
              width={1020}
              height={1020}
              fetchPriority="high"
              className="relative aspect-[4/4.6] w-full rounded-3xl object-cover object-[78%_center] shadow-soft sm:aspect-[4/5]"
            />
            <div className="absolute bottom-3 left-3 right-3 rounded-2xl bg-card/95 px-4 py-3 shadow-soft backdrop-blur-sm sm:bottom-6 sm:left-4 sm:right-auto sm:bg-card sm:px-5 sm:py-4 md:bottom-8 md:-left-6 lg:-left-8">
              <p className="font-display text-sm font-bold sm:text-base">
                Dr. Vaibhaw Upadhyay
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">
                Dermatologist
              </p>
              <p className="mt-1.5 flex items-center gap-2 text-xs font-medium sm:mt-2 sm:text-sm">
                <Clock
                  className="size-3.5 shrink-0 text-primary sm:size-4"
                  aria-hidden
                />{" "}
                Mon to Sat, 10 AM to 7 PM
              </p>
            </div>
          </div>
        </section>

        {/* Concerns */}
        <section
          id="concerns"
          className="bg-brand-deep text-brand-deep-foreground"
        >
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-16">
            <Eyebrow onDark>What we treat</Eyebrow>
            <h2 className="mt-2.5 max-w-xl font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Whatever is troubling your hair, scalp or skin.
            </h2>
            <ul className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-brand-deep-foreground/15 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
              {concernItems.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3.5 bg-brand-deep p-4 sm:p-5"
                >
                  <Icon
                    className="mt-0.5 size-5 shrink-0 text-brand-deep-foreground/85"
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold leading-snug">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-snug text-brand-deep-foreground/75">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Approach */}
        <section
          id="approach"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-8 md:py-24"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-[320px] sm:max-w-[360px]">
              <div
                className="pointer-events-none absolute -bottom-2.5 -left-2.5 right-4 top-4 rounded-3xl bg-secondary sm:-bottom-3 sm:-left-3 sm:right-6 sm:top-6"
                aria-hidden
              />
              <div className="relative">
                <AutoMuteVideo
                  src="/videos/how-care-works.mp4"
                  poster="/images/scalp-care.jpg"
                  className="aspect-[9/16] max-h-[600px] w-full object-cover"
                />
              </div>
            </div>

            <div>
              <Eyebrow>How care works</Eyebrow>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                Find the cause first, then treat it.
              </h2>

              <ol className="mt-8 border-t border-border sm:mt-10">
                {careSteps.map(({ number, phase, title, text }) => (
                  <li
                    key={number}
                    className="grid grid-cols-[2.75rem_minmax(0,1fr)] gap-4 border-b border-border py-5 transition-colors sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-5 sm:py-6"
                  >
                    <span className="font-display text-2xl font-bold leading-none tracking-tight text-primary/45 sm:text-4xl">
                      {number}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                        {phase}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold text-foreground sm:text-xl">
                        {title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {text}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Results */}
        <section
          id="results"
          className="border-t border-border/70 bg-background py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-8">
            <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow>Patient results</Eyebrow>
                <h2 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-balance sm:text-4xl">
                  Real follow-ups from our clinic.
                </h2>
              </div>
              <p className="max-w-xs text-sm text-muted-foreground">
                Tap any video to turn sound on.
              </p>
            </div>

            <ResultsShowcase items={patientResults} />
          </div>
        </section>

        {/* Reviews */}
        <section id="reviews" className="bg-secondary">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:gap-12 sm:px-8 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:py-24">
            <div>
              <p className="font-display text-6xl font-bold leading-none text-brand-deep sm:text-7xl lg:text-8xl">
                {clinic.rating}
              </p>
              <div className="mt-3 flex text-star sm:mt-4" aria-hidden>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-5 fill-current" />
                ))}
              </div>
              <p className="mt-2.5 text-sm text-secondary-foreground sm:mt-3 sm:text-base">
                out of 5, from {clinic.reviewCount} reviews on Google
              </p>
            </div>
            <div className="min-w-0">
              <Eyebrow>What patients mention</Eyebrow>
              <ul className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4">
                {reviewMentions.map((m) => (
                  <li
                    key={m}
                    className="border-b border-primary/15 pb-3.5 font-display text-lg font-semibold text-secondary-foreground sm:pb-4 sm:text-2xl"
                  >
                    {m}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                variant="link"
                className="mt-5 h-auto p-0 text-sm sm:mt-6 sm:text-base"
              >
                <a href={clinic.mapsHref} target="_blank" rel="noreferrer">
                  Read the reviews on Google
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Book */}
        <section
          id="book"
          className="mx-auto max-w-6xl px-4 py-14 sm:px-8 sm:py-20 md:py-28"
        >
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
            <div>
              <Eyebrow>Appointments</Eyebrow>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:mt-4 sm:text-4xl lg:text-5xl">
                Book your visit.
              </h2>
              <p className="mt-4 max-w-md text-base text-muted-foreground sm:mt-5 sm:text-lg">
                Send a request and the clinic will contact you to confirm a
                time. Prefer to talk? Call or message directly.
              </p>
              <div className="mt-7 grid w-full gap-3 sm:mt-8 sm:max-w-sm">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 justify-start rounded-2xl px-5 text-sm sm:h-13 sm:text-base"
                >
                  <a href={clinic.phoneHref}>
                    <Phone aria-hidden /> Call {clinic.phoneDisplay}
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 justify-start rounded-2xl px-5 text-sm sm:h-13 sm:text-base"
                >
                  <a
                    href={clinic.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle aria-hidden /> Message on WhatsApp
                  </a>
                </Button>
              </div>
            </div>
            <BookingForm />
          </div>
        </section>

        <VisitSection />

        {/* FAQ */}
        <section
          id="faq"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-8 md:py-16"
        >
          <Eyebrow>Common questions</Eyebrow>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-4xl">
            Before you visit
          </h2>

          <dl className="mt-7 grid grid-cols-1 gap-x-8 border-t border-border sm:mt-8 sm:grid-cols-2 lg:gap-x-12">
            {faqItems.map((item) => (
              <div key={item.q} className="border-b border-border py-4">
                <dt className="font-display text-base font-bold text-foreground">
                  {item.q}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <Footer />
    </div>
  );
}
