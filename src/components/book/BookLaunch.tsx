"use client";

import { useEffect, useState } from "react";
import type { BookFormat } from "@/lib/book";

const GOLD = "#C9A24D";

function useReleased(releaseISO: string) {
  const target = new Date(releaseISO).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = now === null ? null : Math.max(0, target - now);
  const released = now !== null && now >= target;
  return { remaining, released };
}

export function Countdown({ releaseISO }: { releaseISO: string }) {
  const { remaining, released } = useReleased(releaseISO);

  if (released) {
    return (
      <p className="uppercase tracking-[0.34em] text-[11px]" style={{ color: GOLD }}>
        Available now
      </p>
    );
  }

  const s = remaining === null ? 0 : Math.floor(remaining / 1000);
  const parts = [
    { label: "Days", value: Math.floor(s / 86400) },
    { label: "Hours", value: Math.floor((s % 86400) / 3600) },
    { label: "Minutes", value: Math.floor((s % 3600) / 60) },
    { label: "Seconds", value: s % 60 },
  ];

  return (
    <div
      className="flex items-stretch gap-3 sm:gap-4"
      aria-label="Time until release"
      style={{ opacity: remaining === null ? 0 : 1, transition: "opacity .6s ease" }}
    >
      {parts.map((p) => (
        <div
          key={p.label}
          className="min-w-[64px] sm:min-w-[78px] rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center backdrop-blur-sm"
        >
          <div className="font-serif text-3xl sm:text-4xl tabular-nums leading-none">
            {String(p.value).padStart(2, "0")}
          </div>
          <div className="mt-2 uppercase tracking-[0.28em] text-[9px] text-white/45">
            {p.label}
          </div>
        </div>
      ))}
    </div>
  );
}

export function PrimaryCTA({
  releaseISO,
  className = "",
}: {
  releaseISO: string;
  className?: string;
}) {
  const { released } = useReleased(releaseISO);
  return (
    <a
      href="#formats"
      className={[
        "inline-flex items-center justify-center rounded-full px-10 py-5 whitespace-nowrap",
        "uppercase tracking-[0.26em] text-[11px] font-medium text-black",
        "bg-[#C9A24D] hover:bg-[#d6b260] transition",
        "shadow-[0_20px_60px_rgba(201,162,77,0.25)]",
        className,
      ].join(" ")}
    >
      {released ? "Get Your Copy" : "Pre-order Now"}
    </a>
  );
}

export function FormatCards({
  formats,
  releaseISO,
}: {
  formats: BookFormat[];
  releaseISO: string;
}) {
  const { released } = useReleased(releaseISO);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
      {formats.map((f) => {
        const live = Boolean(f.url);
        return (
          <div
            key={f.name}
            className={[
              "group flex h-full flex-col rounded-3xl border p-7 backdrop-blur-sm transition",
              live
                ? "border-[#C9A24D]/30 bg-white/[0.03] hover:border-[#C9A24D]/60"
                : "border-white/10 bg-white/[0.02]",
            ].join(" ")}
          >
            <div className="h-px w-8" style={{ backgroundColor: GOLD }} />
            <h3 className="mt-5 font-serif text-2xl">{f.name}</h3>
            <p className="mt-2 text-sm text-white/55">{f.detail}</p>
            {f.price && (
              <p className="mt-4 font-serif text-2xl" style={{ color: GOLD }}>
                {f.price}
              </p>
            )}

            <div className="mt-auto pt-7">
              {live ? (
                <a
                  href={f.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-full bg-[#C9A24D] px-5 py-3.5 text-[10px] font-medium uppercase tracking-[0.26em] text-black transition hover:bg-[#d6b260]"
                >
                  {released ? "Buy Now" : "Pre-order"}
                </a>
              ) : (
                <span className="flex w-full items-center justify-center rounded-full border border-white/15 px-5 py-3.5 text-[10px] uppercase tracking-[0.26em] text-white/45">
                  Coming Soon
                </span>
              )}
              {f.store && live && (
                <p className="mt-3 text-center text-[11px] text-white/40">{f.store}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
