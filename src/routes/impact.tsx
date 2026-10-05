import { createFileRoute, Link } from "@tanstack/react-router";
import { btn, Card, Empty, Journey, PageHeader, Tag } from "@/components/ui-kit";
import { useImpact } from "@/lib/store";

export const Route = createFileRoute("/impact")({
  head: () => ({
    meta: [
      { title: "Impact — SECOND LIFE" },
      { name: "description", content: "The e-waste and carbon you've saved by reusing parts." },
      { property: "og:title", content: "Impact — SECOND LIFE" },
      {
        property: "og:description",
        content: "The e-waste and carbon you've saved by reusing parts.",
      },
    ],
  }),
  component: ImpactPage,
});

function ImpactPage() {
  const { completed, kg, co2, parts, money } = useImpact();
  const badges = [
    { name: "First Build", earned: completed.length >= 1 },
    { name: "Circular Maker", earned: completed.length >= 3 },
    { name: "1 kg Saved", earned: kg >= 1 },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Your impact"
        sub="Every number here comes from projects you've finished."
      />
      <Card>
        <Journey active={completed.length ? 5 : 0} />
      </Card>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="E-waste diverted" value={`${kg.toFixed(1)} kg`} />
        <Metric label="CO₂e avoided" value={`${co2.toFixed(1)} kg`} />
        <Metric label="Parts reused" value={parts} />
        <Metric label="Money saved" value={`₹${money}`} />
      </div>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Completed projects</h2>
        {completed.length === 0 ? (
          <Empty title="No finished projects yet">
            Complete a build to see your impact grow.
            <div className="mt-3">
              <Link to="/projects" className={btn.primary}>
                Find a project
              </Link>
            </div>
          </Empty>
        ) : (
          <div className="space-y-3">
            {completed.map((p) => (
              <Card key={p.id} className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-muted-foreground">{p.required.length} parts reused</p>
                </div>
                <p className="text-sm">
                  <strong>{p.kgDiverted} kg</strong> · {p.co2Kg} kg CO₂e
                </p>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Badges</h2>
        <div className="flex flex-wrap gap-2">
          {badges.map((b) => (
            <Tag key={b.name} tone={b.earned ? "dark" : "outline"}>
              {b.earned ? "✓ " : ""}
              {b.name}
            </Tag>
          ))}
        </div>
      </section>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </Card>
  );
}
