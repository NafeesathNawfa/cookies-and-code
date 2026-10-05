import { createFileRoute } from "@tanstack/react-router";
import { categories } from "../lib/placeholder-data";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Browse Categories — Cookies & Code" },
      { name: "description", content: "Browse categories of reusable electronics and e-waste." },
      { property: "og:title", content: "Browse Categories — Cookies & Code" },
      { property: "og:description", content: "Browse categories of reusable electronics and e-waste." },
    ],
  }),
  component: BrowsePage,
});

function BrowsePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Browse categories</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Find reusable electronics by category.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className="rounded-xl border border-border bg-card p-5 transition-colors hover:border-ring"
          >
            <h2 className="text-base font-semibold text-card-foreground">{cat.name}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">
              {cat.count} items available
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
