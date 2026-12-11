"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { BOOK } from "@/lib/book";

const GOLD = "#C9A24D";
const L = BOOK.launch;
const SEEN_KEY = "ata-invite-dismissed";

function details() {
  return [L.time, [L.venue, L.city].filter(Boolean).join(", ")].filter(Boolean) as string[];
}

function RsvpButton({ className = "", label = "RSVP Now" }: { className?: string; label?: string }) {
  return (
    <a
      href={L.rsvpUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={[
        "inline-flex items-center justify-center rounded-full px-10 py-5 whitespace-nowrap",
        "uppercase tracking-[0.26em] text-[11px] font-medium text-black",
        "bg-[#C9A24D] hover:bg-[#d6b260] transition",
        "shadow-[0_20px_60px_rgba(201,162,77,0.30)]",
        className,
      ].join(" ")}
    >
      {label}
    </a>
  );
}

/** Thin gold bar pinned to the top of the page. */
export function InviteBar() {
  return (
    <a
      href={L.rsvpUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border-b border-[#C9A24D]/30 bg-[linear-gradient(90deg,rgba(201,162,77,0.10),rgba(201,162,77,0.22),rgba(201,162,77,0.10))] px-6 py-3 text-center"
    >
      <span className="uppercase tracking-[0.28em] text-[10px] sm:text-[11px] text-white/85">
        You&apos;re invited · {L.title} · {L.dateLabel}
      </span>
      <span
        className="ml-3 uppercase tracking-[0.28em] text-[10px] sm:text-[11px] font-medium transition group-hover:opacity-80"
        style={{ color: GOLD }}
      >
        RSVP →
      </span>
    </a>
  );
}

/** Full-width invitation section. */
export function InviteSection() {
  const info = details();
  return (
    <section id="launch" className="scroll-mt-10 px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
      <div className="relative overflow-hidden rounded-[2rem] border border-[#C9A24D]/35 bg-[#0b0a08] shadow-[0_60px_160px_rgba(0,0,0,0.65)]">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(201,162,77,0.22),transparent_62%)]" />
        <div className="pointer-events-none absolute inset-3 rounded-[1.6rem] border border-[#C9A24D]/15" />

        <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto] items-center gap-12 px-8 py-16 sm:px-14 md:px-20 md:py-24">
          <div>
            <p className="uppercase tracking-[0.42em] text-[11px]" style={{ color: GOLD }}>
              You&apos;re Invited
            </p>
            <h2 className="mt-6 font-serif text-5xl md:text-7xl leading-[0.98]">
              {L.title}
            </h2>
            <p className="mt-6 font-serif text-2xl md:text-3xl text-white/85">{L.dateLabel}</p>
            {info.length > 0 && (
              <div className="mt-4 space-y-1 text-white/60 text-lg">
                {info.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
            )}
            <div className="mt-8 h-px w-16" style={{ backgroundColor: GOLD }} />
            <p className="mt-8 max-w-xl text-white/65 text-lg leading-relaxed">
              Join Dr. Billy Okoye to celebrate the release of{" "}
              <em className="not-italic text-white/90">From Ambition to Assets</em>. Please
              reserve your place.
            </p>
            <div className="mt-10">
              <RsvpButton label="Reserve Your Seat" />
            </div>
          </div>

          <div className="relative mx-auto hidden md:block w-[220px] aspect-[2/3] rotate-[4deg]">
            <Image
              src={BOOK.cover}
              alt={`${BOOK.title} book cover`}
              fill
              sizes="220px"
              className="rounded-md object-cover shadow-[24px_30px_60px_rgba(0,0,0,0.8)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Invitation pop-up. Opens once per visitor after a short delay or some scrolling. */
export function InviteModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Stop inviting once the launch day has passed.
    if (Date.now() > new Date(BOOK.releaseISO).getTime() + 24 * 3600 * 1000) return;
    let seen = false;
    try {
      seen = window.localStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;

    let fired = false;
    const show = () => {
      if (fired) return;
      fired = true;
      setOpen(true);
      cleanup();
    };
    const timer = window.setTimeout(show, 7000);
    const onScroll = () => {
      const h = document.documentElement;
      if (h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight) > 0.35) show();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const cleanup = () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    return cleanup;
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {}
  }

  if (!open) return null;
  const info = details();

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="invite-title"
    >
      <div
        className="absolute inset-0 bg-black/75 backdrop-blur-sm animate-[fadeIn_.4s_ease] motion-reduce:animate-none"
        onClick={dismiss}
      />
      <div className="relative w-full max-w-lg overflow-hidden rounded-[1.75rem] border border-[#C9A24D]/40 bg-[#0b0a08] text-center shadow-[0_60px_160px_rgba(0,0,0,0.8)] animate-[rise_.5s_cubic-bezier(.2,.8,.2,1)] motion-reduce:animate-none">
        <div className="pointer-events-none absolute left-1/2 -top-40 h-80 w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(201,162,77,0.30),transparent_65%)]" />
        <div className="pointer-events-none absolute inset-2.5 rounded-[1.4rem] border border-[#C9A24D]/15" />

        <button
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close invitation"
          className="absolute right-5 top-5 z-10 h-9 w-9 rounded-full border border-white/15 text-white/60 hover:text-white hover:border-white/30 transition"
        >
          ×
        </button>

        <div className="relative px-8 pt-12 pb-10 sm:px-12">
          <div className="relative mx-auto w-[96px] aspect-[2/3]">
            <Image
              src={BOOK.cover}
              alt=""
              fill
              sizes="96px"
              className="rounded-sm object-cover shadow-[12px_16px_32px_rgba(0,0,0,0.8)]"
            />
          </div>
          <p className="mt-8 uppercase tracking-[0.42em] text-[10px]" style={{ color: GOLD }}>
            You&apos;re Invited
          </p>
          <h2 id="invite-title" className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.02] text-white">
            {L.title}
          </h2>
          <p className="mt-4 font-serif text-xl text-white/85">{L.dateLabel}</p>
          {info.map((t) => (
            <p key={t} className="mt-1 text-white/55">
              {t}
            </p>
          ))}
          <p className="mt-6 text-white/60 leading-relaxed">
            Celebrate the release of <span className="text-white/90">From Ambition to Assets</span>{" "}
            with Dr. Billy Okoye.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4">
            <RsvpButton className="w-full sm:w-auto" />
            <button
              onClick={dismiss}
              className="uppercase tracking-[0.26em] text-[10px] text-white/40 hover:text-white/70 transition"
            >
              Maybe later
            </button>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        @keyframes rise{from{opacity:0;transform:translateY(24px) scale(.97)}to{opacity:1;transform:none}}
      `}</style>
    </div>
  );
}

export { RsvpButton };
