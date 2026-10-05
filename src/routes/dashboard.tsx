import { createFileRoute, Link } from "@tanstack/react-router";
import { btn, Card, Journey, Meter, PageHeader, Tag } from "@/components/ui-kit";
import { IconArrow, IconSpark } from "@/components/icons";
import { feasibility, useImpact, useStore } from "@/lib/store";
import { demoUser } from "@/lib/placeholder-data";

export const Route = createFileRoute("/dashboard")({
  head: () => ({
    meta: [
      { title: "Home — SECOND LIFE" },
      {
        name: "description",
        content: "Your components, best project matches and impact at a glance.",
      },
      { property: "og:title", content: "Home — SECOND LIFE" },
      {
        property: "og:description",
        content: "Your components, best project matches and impact at a glance.",
      },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const { inventory, projects, progress } = useStore();
  const impact = useImpact();
  const ranked = projects
    .map((p) => ({ p, f: feasibility(p, inventory) }))
    .sort((a, b) => b.f.score - a.f.score)
    .slice(0, 3);
  const active = projects.filter((p) => progress[p.id]?.status === "in-progress");
  const stage = impact.completed.length ? 5 : active.length ? 4 : 1;

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Hi ${demoUser.name}`}
        sub="Here's what you can build with the parts you already have."
      />
      <Card>
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Your circular journey
        </p>
        <Journey active={stage} />
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <Stat label="Components in drawer" value={impact.inStock} to="/inventory" />
        <Stat label="Projects in progress" value={active.length} to="/projects" />
        <Stat label="E-waste diverted" value={`${impact.kg.toFixed(1)} kg`} to="/impact" />
      </div>

      <section>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">Best matches for your parts</h2>
          <Link to="/projects" className="text-sm font-semibold text-primary hover:underline">
            See all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {ranked.map(({ p, f }) => (
            <Link
              key={p.id}
              to="/projects/$id"
              params={{ id: p.id }}
              className="group flex flex-col rounded-lg border border-border bg-card p-5 transition hover:border-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex items-center justify-between">
                <Tag tone={f.score === 100 ? "dark" : "warn"}>
                  {f.score === 100 ? "Ready to build" : `${f.missing.length} missing`}
                </Tag>
                <span className="text-sm font-bold">{f.score}%</span>
              </div>
              <h3 className="mt-3 font-semibold">{p.name}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.summary}</p>
              <div className="mt-4">
                <Meter value={f.score} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <Card className="flex flex-col gap-4 bg-secondary sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-semibold">Need a fresh idea?</h2>
          <p className="text-sm text-secondary-foreground/80">
            Let AI suggest a project using only what's in your drawer.
          </p>
        </div>
        <Link to="/ideas" className={btn.primary}>
          <IconSpark /> Generate idea <IconArrow />
        </Link>
      </Card>
    </div>
  );
}

function Stat({
  label,
  value,
  to,
}: {
  label: string;
  value: string | number;
  to: "/inventory" | "/projects" | "/impact";
}) {
  return (
    <Link
      to={to}
      className="rounded-lg border border-border bg-card p-5 transition hover:border-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </Link>
  );
}
