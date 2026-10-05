import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { btn } from "@/components/ui-kit";
import TextType from "@/components/TextType";

export const Route = createFileRoute("/signin")({
  head: () => ({
    meta: [
      { title: "Sign in — SECOND LIFE" },
      {
        name: "description",
        content: "Sign in to SECOND LIFE, the campus circular electronics community.",
      },
      { property: "og:title", content: "Sign in — SECOND LIFE" },
      {
        property: "og:description",
        content: "Sign in to SECOND LIFE, the campus circular electronics community.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LoginPage,
});

const input =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/40";

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("janani@campus.edu");
  const [password, setPassword] = useState("demo1234");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="grid min-h-screen md:grid-cols-2">
      <section className="flex flex-col justify-between bg-foreground p-8 text-primary-foreground md:p-12">
        <p className="text-lg font-bold tracking-tight">SECOND LIFE</p>
        <div className="my-12 md:my-0">
          <h1 className="min-h-[2.9em] text-4xl font-bold leading-tight md:text-5xl">
            <TextType
              text={["Reuse.", "Build.", "Make an Impact."]}
              typingSpeed={75}
              deletingSpeed={30}
              pauseDuration={1500}
              initialDelay={400}
              cursorCharacter="|"
              cursorClassName="text-secondary"
            />
          </h1>
          <p className="mt-4 font-semibold text-primary-foreground">
            From a drawer of parts to a finished build.
          </p>
          <p className="mt-2 max-w-md text-sm text-secondary">
            Turn the components sitting in your drawer into real projects — and trade the missing
            parts with students on your campus.
          </p>
        </div>
        <HeroTimeline />
      </section>
      <section className="flex items-center justify-center p-6 md:p-12">
        <form onSubmit={submit} className="w-full max-w-sm space-y-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Welcome back</h2>
            <p className="mt-1 text-sm text-muted-foreground">Sign in with your campus email.</p>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-sm font-medium">
              Campus email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={input}
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={input}
            />
          </div>
          <button type="submit" className={`${btn.primary} w-full`}>
            Sign in as Janani
          </button>
          <p className="text-center text-xs text-muted-foreground">
            Demo prototype — any credentials work.
          </p>
        </form>
      </section>
    </div>
  );
}

const heroSteps = ["Unused Components", "Project Match", "Missing Part", "Marketplace", "Impact"];

function HeroTimeline() {
  return (
    <ol className="space-y-4" aria-label="How the platform works">
      {heroSteps.map((step, i) => (
        <li key={step} className="relative flex items-center gap-4">
          {i < heroSteps.length - 1 && (
            <span
              aria-hidden
              className="absolute left-[0.95rem] top-8 h-5 w-px bg-primary-foreground/25"
            />
          )}
          <span
            className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-bold ${
              i === 0
                ? "border-secondary bg-secondary text-foreground"
                : "border-secondary/40 text-secondary"
            }`}
          >
            {`0${i + 1}`}
          </span>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary-foreground/80">
            {step}
          </span>
        </li>
      ))}
    </ol>
  );
}
