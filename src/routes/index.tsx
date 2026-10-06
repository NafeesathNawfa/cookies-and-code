import { createFileRoute, Link } from "@tanstack/react-router";
import electronicBoard from "@/assets/electronic-board.jpg";
import { listings } from "@/lib/placeholder-data";
import { IconArrow, IconCheck, IconChip, IconLeaf, IconSpark } from "@/components/icons";
import TextType from "@/components/TextType";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "SECOND LIFE — Reuse. Build. Make an Impact." },
      { name: "description", content: "Turn unused electronics into useful projects. Discover what you can build, find what you're missing, and exchange components with students around you." },
      { property: "og:title", content: "SECOND LIFE — Reuse. Build. Make an Impact." },
      { property: "og:description", content: "Turn unused electronics into useful projects with students on your campus." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const steps = [
  { n: "01", title: "Unused Components", body: "Log what is sitting in your drawer." },
  { n: "02", title: "Project Match", body: "We match it to projects you can build." },
  { n: "03", title: "Missing Component", body: "Spot the one part that is holding you back." },
  { n: "04", title: "Marketplace", body: "Find it from a verified student nearby." },
  { n: "05", title: "Completed Project", body: "Follow the build steps to the finish." },
  { n: "06", title: "Impact", body: "Watch your reuse and recirculation grow." },
];

const lcdListings = [
  { part: "LCD Display 16x2", seller: "Priya", condition: "Used · Good", price: 80 },
  { part: "LCD Display 16x2 (blue)", seller: "Sneha", condition: "Like new", price: 90 },
  { part: "LCD Display 16x2", seller: "Arun", condition: "Used · Good", price: 95 },
];

function LandingHeader() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 md:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold tracking-tight text-foreground">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-foreground text-secondary">
            <IconLeaf />
          </span>
          SECOND LIFE
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex" aria-label="Landing">
          <a href="#how-it-works" className="hover:text-foreground">How it works</a>
          <a href="#marketplace" className="hover:text-foreground">Marketplace</a>
          <a href="#ai-generator" className="hover:text-foreground">AI Generator</a>
        </nav>
        <div className="flex items-center gap-3">
          <Link to="/signin" className="text-sm font-semibold text-foreground hover:underline">Sign in</Link>
          <Link
            to="/signin"
            className="inline-flex min-h-10 items-center rounded-md bg-foreground px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Open demo
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:px-8 md:py-20">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Second Life · Campus Electronics
        </p>
        <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-foreground md:text-6xl">
          <TextType
            text={["Reuse.", "Build.", "Make an Impact."]}
            typingSpeed={75}
            deletingSpeed={30}
            pauseDuration={1500}
            initialDelay={400}
            cursorCharacter="|"
            cursorClassName="text-primary"
          />
        </h1>
        <p className="mt-5 max-w-md text-base text-muted-foreground">
          Turn unused electronics into useful projects by discovering what you can build, finding what you're missing, and exchanging components with students around you.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            to="/signin"
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-foreground px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            Explore Projects <IconArrow />
          </Link>
          <a
            href="#marketplace"
            className="inline-flex min-h-11 items-center rounded-md border border-border bg-card px-5 text-sm font-semibold text-foreground transition hover:bg-muted"
          >
            Browse Marketplace
          </a>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">
          Interactive prototype. All students, listings and prices are fictional demo data.
        </p>
      </div>

      <div className="relative">
        <img
          src={electronicBoard}
          alt="A used electronic circuit board ready for a second life"
          className="aspect-[4/3] w-full rounded-xl border border-border object-cover"
        />
        <div className="absolute -top-3 right-3 flex items-center gap-3 rounded-lg border border-border bg-card p-3 shadow-sm">
          <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/15 text-primary"><IconChip /></span>
          <div className="text-xs">
            <p className="font-semibold text-foreground">Arduino UNO × 2</p>
            <p className="text-muted-foreground">1 unused in your drawer</p>
          </div>
        </div>
        <div className="absolute -bottom-4 left-3 w-64 rounded-lg border border-border bg-card p-3 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-foreground">Smart Parking Assistant</p>
            <span className="rounded-full bg-secondary px-2 py-0.5 text-[11px] font-semibold text-foreground">94% Feasible</span>
          </div>
          <div className="mt-2 h-1.5 rounded-full bg-muted">
            <div className="h-full w-[94%] rounded-full bg-primary" />
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Missing: LCD Display</span>
            <span>6 listings · ₹80</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-foreground py-16 text-primary-foreground md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <h2 className="max-w-xl text-3xl font-bold leading-tight tracking-tight md:text-4xl">
          From a drawer of parts to a finished build.
        </h2>
        <p className="mt-3 max-w-md text-sm text-secondary">
          One loop, six steps. Every component that would have become waste gets another life.
        </p>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n}>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
                {s.n} · {s.title}
              </p>
              <div className="mt-3 grid h-20 place-items-center rounded-lg border border-primary-foreground/15 bg-primary-foreground/5">
                <span className="text-2xl font-bold text-secondary">{s.n}</span>
              </div>
              <p className="mt-3 text-sm text-primary-foreground/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function DrawerSection() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
      <div>
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
          Start with what is already in your drawer.
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Add each component with its condition. SecondLife notices which units you are not using and what they could become.
        </p>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <p className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" /> My E-Waste
        </p>
        <div className="grid h-28 place-items-center bg-primary/15 text-primary"><IconChip /></div>
        {[
          { name: "Arduino UNO", meta: "Qty 2 · Working", tag: "You have 1 unused unit" },
          { name: "Ultrasonic Sensor", meta: "Qty 1 · Working", tag: null },
        ].map((row) => (
          <div key={row.name} className="flex items-center justify-between border-t border-border px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/15 text-primary"><IconChip /></span>
              <div>
                <p className="text-sm font-semibold text-foreground">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.meta}</p>
              </div>
            </div>
            {row.tag && (
              <span className="rounded-full bg-secondary px-2 py-1 text-[11px] font-semibold text-foreground">{row.tag}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function MissingSection() {
  const rows = [
    { name: "Arduino UNO", ok: true },
    { name: "Ultrasonic Sensor", ok: true },
    { name: "Servo Motor", ok: true },
    { name: "LCD Display", ok: false },
  ];
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-16 md:grid-cols-2 md:px-8 md:pb-24">
      <div className="order-2 overflow-hidden rounded-xl border border-border bg-card md:order-1">
        <p className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" /> Smart Parking Assistant · Components Required
        </p>
        {rows.map((r) => (
          <div key={r.name} className="flex items-center justify-between border-b border-border px-4 py-3">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/15 text-primary"><IconChip /></span>
              <p className="text-sm font-semibold text-foreground">{r.name}</p>
            </div>
            {r.ok ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-1 text-[11px] font-semibold text-foreground">
                <IconCheck /> Available
              </span>
            ) : (
              <span className="rounded-full bg-destructive/15 px-2 py-1 text-[11px] font-semibold text-destructive">Missing</span>
            )}
          </div>
        ))}
        <div className="flex items-center justify-between bg-muted px-4 py-3">
          <p className="text-sm font-semibold text-foreground">6 matching components available</p>
          <Link to="/signin" className="inline-flex min-h-9 items-center rounded-md bg-foreground px-3 text-xs font-semibold text-primary-foreground hover:opacity-90">
            View Marketplace
          </Link>
        </div>
      </div>
      <div className="order-1 md:order-2">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
          See exactly what you are missing.
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          Every project shows a feasibility score from your real inventory. Missing parts link straight to the marketplace, already searched.
        </p>
      </div>
    </section>
  );
}

function BuySection() {
  return (
    <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-16 md:grid-cols-2 md:px-8 md:pb-24">
      <div>
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
          Buy from the student down the hall.
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          A student-to-student marketplace for spare electronics. Verified sellers, campus handover, fair second-hand prices.
        </p>
      </div>
      <div className="overflow-hidden rounded-xl border border-border bg-card">
        <p className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" /> Marketplace · LCD Display
        </p>
        {lcdListings.map((l, i) => (
          <div key={i} className="flex items-center justify-between border-b border-border px-4 py-3 last:border-b-0">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-md bg-primary/15 text-primary"><IconChip /></span>
              <div>
                <p className="text-sm font-semibold text-foreground">{l.part}</p>
                <p className="text-xs text-muted-foreground">{l.seller} · {l.condition}</p>
              </div>
            </div>
            <p className="text-sm font-bold text-foreground">₹{l.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AiSection() {
  return (
    <section id="ai-generator" className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 pb-16 md:grid-cols-2 md:px-8 md:pb-24">
      <div className="order-2 overflow-hidden rounded-xl border border-border bg-card md:order-1">
        <p className="flex items-center gap-2 border-b border-border px-4 py-3 text-xs font-semibold text-muted-foreground">
          <span className="h-2 w-2 rounded-full bg-primary" /> AI Project Generator
        </p>
        <div className="bg-foreground p-5 text-primary-foreground">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/10 px-2 py-1 text-[11px] font-semibold text-secondary">
            <IconSpark /> AI-generated concept
          </span>
          <p className="mt-3 text-lg font-bold">Automatic Plant Watering System</p>
        </div>
        <div className="p-5">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Calculated from your inventory</p>
              <p className="text-2xl font-bold text-foreground">50% feasible</p>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p>2 missing</p>
              <p>4 listings</p>
            </div>
          </div>
          <div className="mt-3 h-1.5 rounded-full bg-muted">
            <div className="h-full w-1/2 rounded-full bg-primary" />
          </div>
        </div>
      </div>
      <div className="order-1 md:order-2">
        <h2 className="text-3xl font-bold leading-tight tracking-tight text-foreground">
          Nothing fits? Generate an idea.
        </h2>
        <p className="mt-3 max-w-md text-sm text-muted-foreground">
          The AI proposes the concept. SecondLife checks it against your components, so the feasibility number is never a guess.
        </p>
      </div>
    </section>
  );
}

function LiveOnCampus() {
  const featured = listings.slice(0, 4);
  return (
    <section id="marketplace" className="border-t border-border bg-muted/50 py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-foreground">Live on campus</h2>
            <p className="mt-1 text-sm text-muted-foreground">Demo listings from fictional student sellers.</p>
          </div>
          <Link to="/signin" className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-foreground hover:bg-muted">
            Browse Marketplace <IconArrow />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((l) => (
            <article key={l.id} className="overflow-hidden rounded-xl border border-border bg-card">
              <div className="relative grid h-32 place-items-center bg-primary/15 text-primary">
                <span className="absolute left-3 top-3 rounded-full bg-card px-2 py-0.5 text-[11px] font-semibold text-foreground">{l.condition}</span>
                <IconChip />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-foreground">{l.part}</p>
                  <p className="text-sm font-bold text-foreground">{l.price === 0 ? "Free" : `₹${l.price}`}</p>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">{l.location}</p>
                <p className="mt-3 border-t border-border pt-3 text-xs font-medium text-foreground">
                  {l.seller} <span className="font-normal text-muted-foreground">· Verified Student</span>
                </p>
                <Link to="/signin" className="mt-3 flex min-h-10 items-center justify-center gap-2 rounded-md border border-border text-sm font-semibold text-foreground hover:bg-muted">
                  View Listing <IconArrow />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-foreground py-16 text-primary-foreground md:py-24">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 md:flex-row md:items-center md:justify-between md:px-8">
        <div>
          <h2 className="max-w-md text-3xl font-bold leading-tight tracking-tight md:text-4xl">
            Give your next component a second life.
          </h2>
        </div>
        <div className="flex items-center gap-5">
          <Link to="/signin" className="inline-flex min-h-11 items-center gap-2 rounded-md bg-secondary px-5 text-sm font-semibold text-foreground transition hover:opacity-90">
            Open the demo <IconArrow />
          </Link>
          <Link to="/signin" className="text-sm font-semibold text-primary-foreground hover:underline">Sign in</Link>
        </div>
      </div>
      <p className="mx-auto mt-16 w-full max-w-6xl px-4 text-xs text-primary-foreground/50 md:px-8">
        SECOND LIFE · Reuse. Build. Make an Impact.
      </p>
    </section>
  );
}

function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <LandingHeader />
      <Hero />
      <HowItWorks />
      <DrawerSection />
      <MissingSection />
      <BuySection />
      <AiSection />
      <LiveOnCampus />
      <FinalCta />
    </div>
  );
}
