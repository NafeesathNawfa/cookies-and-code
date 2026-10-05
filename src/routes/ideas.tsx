import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { btn, Card, PageHeader, Tag } from "@/components/ui-kit";
import { IconSpark } from "@/components/icons";
import { useStore } from "@/lib/store";
import type { Project } from "@/lib/placeholder-data";

export const Route = createFileRoute("/ideas")({
  head: () => ({
    meta: [
      { title: "AI Project Ideas — SECOND LIFE" },
      {
        name: "description",
        content: "Generate project ideas from the components you already own.",
      },
      { property: "og:title", content: "AI Project Ideas — SECOND LIFE" },
      {
        property: "og:description",
        content: "Generate project ideas from the components you already own.",
      },
    ],
  }),
  component: IdeasPage,
});

function IdeasPage() {
  const { inventory, generateIdea } = useStore();
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<Project[]>([]);

  const run = () => {
    setLoading(true);
    setTimeout(() => {
      setIdeas((i) => [generateIdea(), ...i]);
      setLoading(false);
    }, 900);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="AI project ideas" sub="Ideas built around the parts in your drawer." />
      <Card className="space-y-4">
        <p className="text-sm font-medium">Using your components</p>
        <div className="flex flex-wrap gap-2">
          {inventory.map((c) => (
            <Tag key={c.id}>{c.name}</Tag>
          ))}
        </div>
        <button onClick={run} disabled={loading} className={btn.primary}>
          <IconSpark /> {loading ? "Thinking…" : "Generate an idea"}
        </button>
      </Card>
      <div className="grid gap-4 md:grid-cols-2">
        {ideas.map((p) => (
          <Card key={p.id} className="flex flex-col">
            <Tag tone="dark">New idea</Tag>
            <h2 className="mt-3 font-semibold">{p.name}</h2>
            <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.summary}</p>
            <p className="mt-3 text-xs text-muted-foreground">Needs: {p.required.join(", ")}</p>
            <Link to="/projects/$id" params={{ id: p.id }} className={`${btn.secondary} mt-4`}>
              Open project
            </Link>
          </Card>
        ))}
      </div>
    </div>
  );
}
