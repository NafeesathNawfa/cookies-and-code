import type { ReactNode } from "react";
import { journey } from "@/lib/placeholder-data";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  sub,
  action,
}: {
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">{title}</h1>
        {sub && (
          <p className="mt-1 max-w-prose text-sm text-muted-foreground md:text-base">{sub}</p>
        )}
      </div>
      {action}
    </div>
  );
}

export const btn = {
  primary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:bg-foreground active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
  secondary:
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-border bg-card px-4 text-sm font-semibold text-foreground transition hover:border-muted-foreground hover:bg-muted active:translate-y-px focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
};

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div className={cn("rounded-lg border border-border bg-card p-5", className)}>{children}</div>
  );
}

export function Tag({
  children,
  tone = "soft",
}: {
  children: ReactNode;
  tone?: "soft" | "dark" | "warn" | "outline";
}) {
  const tones = {
    soft: "bg-secondary text-secondary-foreground",
    dark: "bg-primary text-primary-foreground",
    warn: "bg-warn text-warn-foreground",
    outline: "border border-border text-muted-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded px-2 py-0.5 text-xs font-semibold",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Meter({ value }: { value: number }) {
  return (
    <div
      className="h-2 w-full overflow-hidden rounded bg-muted"
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn(
          "h-full transition-all",
          value === 100 ? "bg-primary" : "bg-muted-foreground",
        )}
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

export function Journey({ active }: { active: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-1 gap-y-2 text-xs font-medium">
      {journey.map((step, i) => (
        <li key={step} className="flex items-center gap-1">
          <span
            className={cn(
              "rounded px-2 py-1",
              i === active
                ? "bg-primary text-primary-foreground"
                : i < active
                  ? "bg-secondary text-secondary-foreground"
                  : "text-muted-foreground",
            )}
          >
            {step}
          </span>
          {i < journey.length - 1 && <span className="text-muted-foreground">→</span>}
        </li>
      ))}
    </ol>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-border p-8 text-center">
      <p className="font-semibold text-foreground">{title}</p>
      <div className="mt-2 text-sm text-muted-foreground">{children}</div>
    </div>
  );
}
