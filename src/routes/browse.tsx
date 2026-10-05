import { createFileRoute, Link } from "@tanstack/react-router";
import { Card, PageHeader } from "@/components/ui-kit";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/placeholder-data";

export const Route = createFileRoute("/browse")({
  head: () => ({
    meta: [
      { title: "Component Categories — SECOND LIFE" },
      { name: "description", content: "Browse electronic component categories on campus." },
      { property: "og:title", content: "Component Categories — SECOND LIFE" },
      { property: "og:description", content: "Browse electronic component categories on campus." },
    ],
  }),
  component: BrowsePage,
});

function BrowsePage() {
  const { inventory } = useStore();
  return (
    <div>
      <PageHeader title="Categories" sub="See what you own in each type of part." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => {
          const n = inventory.filter((i) => i.category === cat.name).length;
          return (
            <Card key={cat.id}>
              <h2 className="font-semibold">{cat.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{cat.description}</p>
              <p className="mt-3 text-sm">
                You own <strong>{n}</strong>
              </p>
              <Link
                to="/marketplace"
                className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
              >
                Find more on marketplace →
              </Link>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
