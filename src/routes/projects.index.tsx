import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { btn, Meter, PageHeader, Tag } from "@/components/ui-kit";
import { IconSpark } from "@/components/icons";
import { feasibility, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "Projects — SECOND LIFE" },
      {
        name: "description",
        content: "Projects matched to your components, ranked by feasibility.",
      },
      { property: "og:title", content: "Projects — SECOND LIFE" },
      {
        property: "og:description",
        content: "Projects matched to your components, ranked by feasibility.",
      },
    ],
  }),
  component: ProjectsPage,
});

const filters = ["All", "Ready", "Almost", "In progress", "Completed"] as const;

function ProjectsPage() {
  const { projects, inventory, progress } = useStore();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");

  const rows = projects
    .map((p) => ({ p, f: feasibility(p, inventory), s: progress[p.id]?.status ?? "not-started" }))
    .sort((a, b) => b.f.score - a.f.score)
    .filter(({ f, s }) =>
      filter === "All"
        ? true
        : filter === "Ready"
          ? f.score === 100 && s === "not-started"
          : filter === "Almost"
            ? f.score < 100
            : filter === "In progress"
              ? s === "in-progress"
              : s === "completed",
    );

  return (
    <div>
      <PageHeader
        title="Projects"
        sub="Feasibility = how many required parts you already own."
        action={
          <Link to="/ideas" className={btn.secondary}>
            <IconSpark /> AI idea
          </Link>
        }
      />
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1" role="tablist">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "min-h-10 shrink-0 rounded-md border px-3 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              filter === f
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card hover:bg-muted",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      {rows.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No projects in this view yet.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map(({ p, f, s }) => (
            <Link
              key={p.id}
              to="/projects/$id"
              params={{ id: p.id }}
              className="flex flex-col rounded-lg border border-border bg-card p-5 transition hover:border-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <div className="flex flex-wrap items-center gap-2">
                {s === "completed" ? (
                  <Tag tone="dark">Completed</Tag>
                ) : s === "in-progress" ? (
                  <Tag>In progress</Tag>
                ) : f.score === 100 ? (
                  <Tag tone="dark">Ready to build</Tag>
                ) : (
                  <Tag tone="warn">
                    {f.missing.length} part{f.missing.length > 1 ? "s" : ""} missing
                  </Tag>
                )}
                <Tag tone="outline">{p.difficulty}</Tag>
                <Tag tone="outline">{p.hours} h</Tag>
              </div>
              <h2 className="mt-3 font-semibold">{p.name}</h2>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{p.summary}</p>
              <div className="mt-4 flex items-center gap-3">
                <Meter value={f.score} />
                <span className="w-10 text-right text-sm font-bold">{f.score}%</span>
              </div>
              {f.missing.length > 0 && (
                <p className="mt-2 text-xs text-muted-foreground">
                  Missing: {f.missing.join(", ")}
                </p>
              )}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
