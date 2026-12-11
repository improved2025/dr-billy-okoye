import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import { BOOK } from "@/lib/book";
import { Countdown, PrimaryCTA, FormatCards } from "@/components/book/BookLaunch";
import { InviteBar, InviteSection, InviteModal } from "@/components/book/LaunchInvite";

const GOLD = "#C9A24D";

export const metadata = {
  title: `${BOOK.title} | Dr. Billy Okoye`,
  description: `${BOOK.subtitle}. The new book by Dr. Billy Okoye. Releasing ${BOOK.releaseLabel}. Pre-order now.`,
  openGraph: {
    title: `${BOOK.title} by Dr. Billy Okoye`,
    description: `${BOOK.subtitle}. Releasing ${BOOK.releaseLabel}.`,
    images: [{ url: BOOK.ogImage, width: 1200, height: 630 }],
    type: "book",
  },
  twitter: {
    card: "summary_large_image",
    title: `${BOOK.title} by Dr. Billy Okoye`,
    description: `${BOOK.subtitle}. Releasing ${BOOK.releaseLabel}.`,
    images: [BOOK.ogImage],
  },
};

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="uppercase tracking-[0.34em] text-white/55 text-[11px]">{children}</p>
  );
}

export default function BookPage() {
  return (
    <main className="text-white overflow-hidden">
      <InviteBar />

      {/* HERO */}
      <section className="relative px-6 md:px-14 lg:px-20 pt-20 md:pt-28 pb-24 md:pb-32">
        <div className="pointer-events-none absolute right-[-10%] top-[-10%] h-[720px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(201,162,77,0.16),transparent_62%)]" />

        <div className="relative grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] items-center gap-16 lg:gap-20">
          {/* Copy */}
          <div className="order-2 lg:order-1">
          <Reveal>
            <div>
              <Eyebrow>The New Book · {BOOK.releaseLabel}</Eyebrow>

              <h1 className="mt-7 font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.98]">
                From Ambition
                <br />
                <span style={{ color: GOLD }}>to Assets</span>
              </h1>

              <p className="mt-7 text-white/70 text-lg md:text-xl max-w-xl leading-relaxed">
                {BOOK.subtitle}.
              </p>

              <div className="mt-10">
                <Countdown releaseISO={BOOK.releaseISO} />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <PrimaryCTA releaseISO={BOOK.releaseISO} />
                <a
                  href="#launch"
                  className="rounded-full border border-[#C9A24D]/60 px-10 py-5 uppercase tracking-[0.26em] text-[11px] text-[#C9A24D] hover:bg-[#C9A24D]/10 transition"
                >
                  RSVP for the Launch
                </a>
              </div>

              <p className="mt-8 text-white/40 text-xs tracking-wide">
                Hardcover · Paperback · Kindle · eBook · Audiobook
              </p>
            </div>
          </Reveal>
          </div>

          {/* Cover */}
          <div className="order-1 lg:order-2">
          <Reveal delay={0.1}>
            <div className="flex justify-center lg:justify-end">
              <div className="relative [perspective:1600px]">
                <div className="absolute inset-x-6 -bottom-8 h-16 rounded-[50%] bg-black/70 blur-2xl" />
                <div className="relative w-[260px] sm:w-[320px] md:w-[380px] aspect-[2/3] [transform:rotateY(-14deg)_rotateX(2deg)] transition-transform duration-700 hover:[transform:rotateY(-6deg)_rotateX(1deg)]">
                  <Image
                    src={BOOK.cover}
                    alt={`${BOOK.title} by Dr. Billy Okoye, book cover`}
                    fill
                    priority
                    sizes="(min-width: 768px) 380px, 320px"
                    className="rounded-r-md rounded-l-sm object-cover shadow-[30px_40px_80px_rgba(0,0,0,0.75)]"
                  />
                  {/* spine shading */}
                  <div className="pointer-events-none absolute inset-y-0 left-0 w-5 rounded-l-sm bg-gradient-to-r from-black/55 via-white/10 to-transparent" />
                  {/* page gloss */}
                  <div className="pointer-events-none absolute inset-0 rounded-r-md bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.10]" />
                </div>
              </div>
            </div>
          </Reveal>
          </div>
        </div>
      </section>

      {/* ABOUT THE BOOK */}
      <section id="about-the-book" className="scroll-mt-10 px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
          <Reveal>
            <div>
              <Eyebrow>About the Book</Eyebrow>
              <h2 className="mt-6 font-serif text-4xl md:text-5xl leading-[1.05]">
                From a spare parts shop in Umuahia to{" "}
                <span style={{ color: GOLD }}>an American portfolio.</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="space-y-6 text-white/72 text-lg leading-relaxed">
              {BOOK.description.map((p, i) => (
                <p key={i} className={i === 0 ? "text-white/85" : "text-white/70"}>
                  {p}
                </p>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {BOOK.pillars.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 backdrop-blur-sm">
                <p className="font-serif text-4xl" style={{ color: GOLD }}>
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 font-serif text-2xl">{p.title}</h3>
                <p className="mt-3 text-white/65 leading-relaxed">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* LAUNCH INVITATION */}
      <InviteSection />

      {/* EXCERPT (hidden until provided) */}
      {BOOK.excerpt.length > 0 && (
        <section className="px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
          <Reveal>
            <div className="mx-auto max-w-3xl">
              <Eyebrow>An Excerpt</Eyebrow>
              <div className="mt-8 space-y-6 font-serif text-xl md:text-2xl leading-relaxed text-white/85">
                {BOOK.excerpt.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>
        </section>
      )}

      {/* ENDORSEMENTS (hidden until provided) */}
      {BOOK.endorsements.length > 0 && (
        <section className="px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
          <Reveal>
            <Eyebrow>Praise</Eyebrow>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {BOOK.endorsements.map((e, i) => (
              <Reveal key={i} delay={0.05 * i}>
                <figure className="h-full rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10">
                  <blockquote className="font-serif text-xl md:text-2xl leading-relaxed text-white/85">
                    “{e.quote}”
                  </blockquote>
                  <figcaption className="mt-6 text-sm">
                    <span style={{ color: GOLD }}>{e.name}</span>
                    <span className="text-white/45"> · {e.title}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* FORMATS / PRE-ORDER */}
      <section id="formats" className="scroll-mt-10 px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
        <Reveal>
          <div className="max-w-3xl">
            <Eyebrow>Choose Your Edition</Eyebrow>
            <h2 className="mt-6 font-serif text-4xl md:text-5xl leading-[1.05]">
              Reserve your copy before{" "}
              <span style={{ color: GOLD }}>February 7.</span>
            </h2>
            <p className="mt-5 text-white/60 text-lg">
              Every edition releases February 7, 2027.
            </p>
          </div>
        </Reveal>

        <div className="mt-12">
          <FormatCards formats={BOOK.formats} releaseISO={BOOK.releaseISO} />
        </div>
      </section>

      {/* ABOUT THE AUTHOR */}
      <section className="px-6 md:px-14 lg:px-20 pb-24 md:pb-32">
        <Reveal>
          <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] gap-10 md:gap-16 items-center rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-12 backdrop-blur-sm">
            <div className="relative mx-auto w-full max-w-[320px] aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={BOOK.authorPhoto}
                alt="Dr. Billy Okoye"
                fill
                sizes="320px"
                className="object-cover"
              />
            </div>
            <div>
              <Eyebrow>About the Author</Eyebrow>
              <h2 className="mt-5 font-serif text-3xl md:text-4xl">Dr. Billy Okoye</h2>
              <div className="mt-5 h-px w-12" style={{ backgroundColor: GOLD }} />
              <div className="mt-6 space-y-4 text-white/70 leading-relaxed">
                {BOOK.authorBio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              <Link
                href="/about"
                className="mt-8 inline-block uppercase tracking-[0.26em] text-[11px] transition hover:opacity-80"
                style={{ color: GOLD }}
              >
                Full Biography →
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 md:px-14 lg:px-20 pb-32">
        <Reveal>
          <div className="relative overflow-hidden text-center rounded-3xl border border-[#C9A24D]/25 bg-white/[0.02] py-16 sm:py-20 px-6 sm:px-8 backdrop-blur-sm">
            <div className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-64 w-[640px] rounded-full bg-[radial-gradient(circle,rgba(201,162,77,0.16),transparent_65%)]" />
            <div className="relative">
              <p className="uppercase tracking-[0.34em] text-[11px]" style={{ color: GOLD }}>
                {BOOK.releaseLabel}
              </p>
              <h2 className="mt-6 font-serif text-4xl md:text-6xl leading-[1.05]">
                Ambition is the start.
                <br />
                Ownership is the goal.
              </h2>
              <div className="mt-10">
                <PrimaryCTA releaseISO={BOOK.releaseISO} />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
      <InviteModal />
    </main>
  );
}
