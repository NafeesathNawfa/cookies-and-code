import { createFileRoute } from "@tanstack/react-router";
import { marketplaceItems } from "../lib/placeholder-data";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Marketplace — Cookies & Code" },
      { name: "description", content: "Buy and sell refurbished electronics and spare parts." },
      { property: "og:title", content: "Marketplace — Cookies & Code" },
      { property: "og:description", content: "Buy and sell refurbished electronics and spare parts." },
    ],
  }),
  component: MarketplacePage,
});

function MarketplacePage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Marketplace</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Refurbished devices and parts from the community.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {marketplaceItems.map((item) => (
          <div key={item.id} className="rounded-xl border border-border bg-card p-5">
            <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
              {item.category}
            </span>
            <h2 className="mt-2 text-base font-semibold text-card-foreground">{item.title}</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {item.condition} · {item.seller}
            </p>
            <p className="mt-3 text-lg font-bold text-foreground">${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
