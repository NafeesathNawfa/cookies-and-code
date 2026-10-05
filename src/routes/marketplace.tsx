import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { z } from "zod";
import { btn, Card, Empty, PageHeader, Tag } from "@/components/ui-kit";
import { IconPin } from "@/components/icons";
import { feasibility, useStore } from "@/lib/store";
import { listings } from "@/lib/placeholder-data";

export const Route = createFileRoute("/marketplace")({
  validateSearch: (s) => z.object({ part: z.string().optional() }).parse(s),
  head: () => ({
    meta: [
      { title: "Marketplace — SECOND LIFE" },
      { name: "description", content: "Find missing parts from students on your campus." },
      { property: "og:title", content: "Marketplace — SECOND LIFE" },
      { property: "og:description", content: "Find missing parts from students on your campus." },
    ],
  }),
  component: MarketplacePage,
});

const field =
  "min-h-11 w-full rounded-md border border-input bg-card px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/40";

function MarketplacePage() {
  const { part } = Route.useSearch();
  const navigate = Route.useNavigate();
  const { inventory, projects, requested, acquire, request } = useStore();
  const [q, setQ] = useState(part ?? "");
  const [onlyNeeded, setOnlyNeeded] = useState(false);

  const needed = new Set(projects.flatMap((p) => feasibility(p, inventory).missing));
  const owned = new Set(inventory.map((i) => i.name));
  const query = (part ?? q).toLowerCase();
  const rows = listings.filter(
    (l) => l.part.toLowerCase().includes(query) && (!onlyNeeded || needed.has(l.part)),
  );

  return (
    <div>
      <PageHeader
        title="Student marketplace"
        sub="Pick up parts from people on campus — many are free."
      />
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <label htmlFor="q" className="sr-only">
          Search parts
        </label>
        <input
          id="q"
          value={part ?? q}
          onChange={(e) => {
            setQ(e.target.value);
            if (part) navigate({ search: {} });
          }}
          placeholder="Search parts, e.g. motor driver"
          className={`${field} sm:max-w-sm`}
        />
        <label className="flex min-h-11 items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyNeeded}
            onChange={(e) => setOnlyNeeded(e.target.checked)}
            className="h-4 w-4 accent-[var(--primary)]"
          />
          Only parts my projects need
        </label>
      </div>
      {part && (
        <p className="mb-4 text-sm text-muted-foreground">
          Showing listings for <strong className="text-foreground">{part}</strong>, a part missing
          from one of your projects.
        </p>
      )}

      {rows.length === 0 ? (
        <Empty title="No one is offering that yet">
          <button
            className={`${btn.primary} mt-3`}
            onClick={() => {
              request(part ?? q);
              toast.success("Request posted to campus");
            }}
          >
            Request “{part ?? q}”
          </button>
        </Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((l) => {
            const have = owned.has(l.part);
            const isReq = requested.includes(l.part);
            return (
              <Card key={l.id} className="flex flex-col">
                <div className="flex flex-wrap gap-2">
                  {needed.has(l.part) && <Tag tone="warn">Needed for a project</Tag>}
                  <Tag tone="outline">{l.condition}</Tag>
                </div>
                <h2 className="mt-3 font-semibold">{l.part}</h2>
                <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                  <IconPin width={16} height={16} /> {l.location} · {l.seller}
                </p>
                <p className="mt-3 flex-1 text-xl font-bold">
                  {l.price === 0 ? "Free" : `₹${l.price}`}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    disabled={have}
                    onClick={() => {
                      acquire(l.part);
                      toast.success(`${l.part} added to your drawer`);
                    }}
                    className={`${btn.primary} flex-1`}
                  >
                    {have ? "In your drawer" : l.price === 0 ? "Claim" : "Get part"}
                  </button>
                  {!have && (
                    <button
                      onClick={() => {
                        request(l.part);
                        toast(`Message sent to ${l.seller}`);
                      }}
                      disabled={isReq}
                      className={btn.secondary}
                    >
                      {isReq ? "Requested" : "Ask"}
                    </button>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
