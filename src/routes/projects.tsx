import { createFileRoute } from "@tanstack/react-router";
import { projects } from "../lib/placeholder-data";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Cookies & Code" },
      { name: "description", content: "Community reuse and refurbishment projects." },
      { property: "og:title", content: "Projects — Cookies & Code" },
      { property: "og:description", content: "Community reuse and refurbishment projects." },
    ],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">Projects</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Community drives that put reclaimed electronics to work.
      </p>
      <div className="mt-6 space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="rounded-xl border border-border bg-card p-5">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-semibold text-card-foreground">{project.name}</h2>
              <span className="inline-block shrink-0 rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                {project.status}
              </span>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{project.goal}</p>
            <p className="mt-3 text-xs font-medium text-muted-foreground">
              {project.itemsUsed} items used so far
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
