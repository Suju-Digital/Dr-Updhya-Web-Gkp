"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { googleReviews } from "@/data/clinic-content";
import { clinic } from "@/lib/clinic";

function GoogleGIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-10 shrink-0 sm:size-12"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

export function GoogleReviews() {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  function scrollByCard(direction: -1 | 1) {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  return (
    <section id="reviews" className="bg-secondary/60 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        {/* Header row: Google G + rating + heading left, circular arrows right */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 sm:gap-4">
            <GoogleGIcon />
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8a7538] sm:text-sm">
                {clinic.rating} Google rating
              </p>
              <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                Google reviews
              </h2>
            </div>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous reviews"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-foreground/25 bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next reviews"
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-foreground/25 bg-card text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </div>

        {/* Horizontal scrollable review cards (Traya-style) */}
        <div
          ref={scrollerRef}
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {googleReviews.map((review) => (
            <article
              key={review.name}
              className="flex w-[265px] shrink-0 snap-start flex-col justify-between rounded-xl border border-foreground/15 bg-card p-5 shadow-xs sm:w-[275px]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex text-star" aria-label="5 out of 5 stars">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <Star key={i} className="size-4 fill-current" aria-hidden />
                    ))}
                  </span>
                  <span className="text-[11px] text-muted-foreground">
                    {review.date}
                  </span>
                </div>
                <p className="mt-3.5 text-sm leading-relaxed text-foreground/85 line-clamp-5">
                  {review.text}
                </p>
              </div>

              <p className="mt-5 font-display text-sm font-bold text-foreground">
                {review.name}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
