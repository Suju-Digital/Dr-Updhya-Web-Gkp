"use client";

import { useState } from "react";
import { MoveHorizontal, X } from "lucide-react";
import { AutoMuteVideo } from "@/components/site/AutoMuteVideo";

export interface PatientResult {
  id: string;
  label: string;
  title: string;
  summary: string;
  beforeImage: string;
  afterImage: string;
  video: string;
}

export function ResultsShowcase({ items }: { items: PatientResult[] }) {
  const [openItem, setOpenItem] = useState<PatientResult | null>(null);
  const [split, setSplit] = useState(50);

  function openCase(item: PatientResult) {
    setSplit(50);
    setOpenItem(item);
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
        {items.map((item) => (
          <article key={item.id} className="flex flex-col">
            {/* Seamless edge-to-edge media frame: video + fused Before/After strip */}
            <div className="overflow-hidden rounded-3xl bg-black shadow-soft ring-1 ring-border/70">
              <AutoMuteVideo
                src={item.video}
                poster={item.afterImage}
                className="aspect-[4/4.6] w-full object-cover"
                containerClassName="group relative block w-full cursor-pointer overflow-hidden bg-black text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              />

              {/* Fused Before / After strip with hairline divider */}
              <button
                type="button"
                onClick={() => openCase(item)}
                aria-label={`Compare before and after for ${item.title}`}
                className="group/ba relative grid w-full cursor-pointer grid-cols-2 gap-px border-t border-white/20 bg-white/80 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={item.beforeImage}
                    alt={`${item.title} — before`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover/ba:scale-105"
                  />
                  <span className="absolute bottom-2 left-2 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-xs">
                    Before
                  </span>
                </div>
                <div className="relative overflow-hidden bg-muted">
                  <img
                    src={item.afterImage}
                    alt={`${item.title} — after`}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover object-center transition-transform duration-300 group-hover/ba:scale-105"
                  />
                  <span className="absolute bottom-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
                    After
                  </span>
                </div>
                <span
                  aria-hidden
                  className="pointer-events-none absolute left-1/2 top-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white bg-brand-deep text-white shadow-md transition-transform group-hover/ba:scale-110"
                >
                  <MoveHorizontal className="size-3.5" />
                </span>
              </button>
            </div>

            {/* Clean caption floating directly on the page background */}
            <div className="mt-3.5 flex items-baseline justify-between gap-3 px-1">
              <h3 className="truncate font-display text-base font-bold text-foreground">
                {item.title}
              </h3>
              <button
                type="button"
                onClick={() => openCase(item)}
                className="shrink-0 cursor-pointer text-xs font-semibold text-primary underline-offset-4 transition-colors hover:text-brand-deep hover:underline"
              >
                Compare
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Modal spotlight: interactive Before/After slider + full tap-to-unmute video */}
      {openItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${openItem.title} before and after comparison`}
          onClick={() => setOpenItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl bg-card p-5 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground sm:text-2xl">
                  {openItem.title}
                </h3>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {openItem.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenItem(null)}
                aria-label="Close"
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-secondary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid items-center gap-6 md:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-2xl border border-border bg-black select-none">
                  <img
                    src={openItem.afterImage}
                    alt={`${openItem.title} — after treatment`}
                    draggable={false}
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 overflow-hidden"
                    style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
                  >
                    <img
                      src={openItem.beforeImage}
                      alt={`${openItem.title} — before treatment`}
                      draggable={false}
                      className="h-full w-full object-cover object-center"
                    />
                  </div>

                  <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-xs">
                    Before
                  </span>
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-primary px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-foreground">
                    After
                  </span>

                  <div
                    className="pointer-events-none absolute inset-y-0 w-0.5 bg-white/95"
                    style={{ left: `${split}%` }}
                  >
                    <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-brand-deep text-white shadow-lg">
                      <MoveHorizontal className="size-4" aria-hidden />
                    </span>
                  </div>

                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={split}
                    onChange={(e) => setSplit(Number(e.target.value))}
                    aria-label={`Drag to compare before and after for ${openItem.title}`}
                    className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
                  />
                </div>
                <p className="mt-2 text-center text-xs font-medium text-primary">
                  Drag slider to compare before &amp; after
                </p>
              </div>

              <div className="mx-auto w-full max-w-[290px]">
                <AutoMuteVideo
                  key={openItem.video}
                  src={openItem.video}
                  poster={openItem.afterImage}
                  className="aspect-[9/16] max-h-[460px] w-full object-cover"
                  containerClassName="group relative block w-full cursor-pointer overflow-hidden rounded-2xl border border-border bg-black text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
