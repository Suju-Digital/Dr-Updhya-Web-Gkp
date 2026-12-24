"use client";

import { useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { Crosshair, ExternalLink, Minus, Plus } from "lucide-react";
import { clinic } from "@/lib/clinic";

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.6;
const DEFAULT_ZOOM = 1.45;
// Focus slightly toward the red pin in the wide map screenshot.
const DEFAULT_OFFSET = { x: 14, y: -4 }; // percentage of container

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Interactive pan-and-zoom map backed by an enhanced high-resolution map image.
 * Behaves like a real map (drag to pan, scroll or +/- to zoom, recenter)
 * with zero cross-origin iframe clipping or resizing glitches.
 * A clean tap/click (or the Open button) opens Google Maps directions.
 */
export function ClinicMap() {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM);
  const [offset, setOffset] = useState(DEFAULT_OFFSET);
  const [dragging, setDragging] = useState(false);

  const dragStartRef = useRef<{
    pointerX: number;
    pointerY: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);

  const maxOffset = (zoom - 1) * 38;

  function applyZoom(nextZoom: number) {
    const clampedZoom = clamp(Number(nextZoom.toFixed(2)), MIN_ZOOM, MAX_ZOOM);
    const nextMax = (clampedZoom - 1) * 38;
    setZoom(clampedZoom);
    setOffset((prev) => ({
      x: clamp(prev.x, -nextMax, nextMax),
      y: clamp(prev.y, -nextMax, nextMax),
    }));
  }

  function resetView() {
    setZoom(DEFAULT_ZOOM);
    setOffset(DEFAULT_OFFSET);
  }

  function handlePointerDown(e: PointerEvent<HTMLDivElement>) {
    // Ignore drags starting on the control buttons or link pill.
    if ((e.target as HTMLElement).closest("button, a")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      originX: offset.x,
      originY: offset.y,
      moved: false,
    };
  }

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    const start = dragStartRef.current;
    if (!start) return;

    const dx = e.clientX - start.pointerX;
    const dy = e.clientY - start.pointerY;
    if (Math.hypot(dx, dy) > 5) {
      start.moved = true;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const nextX = start.originX + (dx / rect.width) * 100;
    const nextY = start.originY + (dy / rect.height) * 100;
    setOffset({
      x: clamp(nextX, -maxOffset, maxOffset),
      y: clamp(nextY, -maxOffset, maxOffset),
    });
  }

  function handlePointerUp(e: PointerEvent<HTMLDivElement>) {
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setDragging(false);

    if (start && !start.moved) {
      window.open(clinic.mapsHref, "_blank", "noopener,noreferrer");
    }
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  }

  function handleWheel(e: WheelEvent<HTMLDivElement>) {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    applyZoom(zoom + delta);
  }

  return (
    <div
      role="region"
      aria-label="Interactive map of Dr. Upadhyay Hair Clinic in Taramandal, Gorakhpur"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        dragStartRef.current = null;
        setDragging(false);
      }}
      onWheel={handleWheel}
      className={`relative h-[300px] w-full select-none overflow-hidden rounded-2xl bg-[#eef3f5] shadow-soft ring-1 ring-border/80 sm:h-[360px] sm:rounded-3xl md:h-[400px] ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
      style={{ touchAction: "none" }}
    >
      <img
        src="/images/clinic-map.jpg?v=2"
        alt="Map showing Dr. Upadhyay Hair Clinic in Taramandal, Gorakhpur"
        draggable={false}
        className={`pointer-events-none h-full w-full object-cover object-center ${
          dragging ? "" : "transition-transform duration-200 ease-out"
        }`}
        style={{
          transform: `translate(${offset.x}%, ${offset.y}%) scale(${zoom})`,
        }}
      />

      {/* Native-feeling map zoom & recenter controls */}
      <div className="absolute right-3 top-3 flex flex-col overflow-hidden rounded-xl border border-border/80 bg-card/95 shadow-sm backdrop-blur-xs">
        <button
          type="button"
          onClick={() => applyZoom(zoom + 0.3)}
          aria-label="Zoom in"
          className="flex size-8 cursor-pointer items-center justify-center border-b border-border/70 text-foreground transition-colors hover:bg-secondary"
        >
          <Plus className="size-4" />
        </button>
        <button
          type="button"
          onClick={() => applyZoom(zoom - 0.3)}
          aria-label="Zoom out"
          className="flex size-8 cursor-pointer items-center justify-center border-b border-border/70 text-foreground transition-colors hover:bg-secondary"
        >
          <Minus className="size-4" />
        </button>
        <button
          type="button"
          onClick={resetView}
          aria-label="Recenter on clinic"
          className="flex size-8 cursor-pointer items-center justify-center text-primary transition-colors hover:bg-secondary"
        >
          <Crosshair className="size-3.5" />
        </button>
      </div>

      {/* Subtle Open in Google Maps link */}
      <a
        href={clinic.mapsHref}
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-card/95 px-3.5 py-1.5 text-xs font-semibold text-brand-deep shadow-sm ring-1 ring-border/70 backdrop-blur-xs transition-colors hover:bg-primary hover:text-primary-foreground"
      >
        Open in Google Maps <ExternalLink className="size-3" aria-hidden />
      </a>
    </div>
  );
}
