import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { btn, Card, Empty, Meter, Tag } from "@/components/ui-kit";
import { IconAlert, IconBack, IconCheck, IconMarket } from "@/components/icons";
import { feasibility, useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects/$id")({
  head: () => ({
    meta: [
      { title: "Project details — SECOND LIFE" },
      {
        name: "description",
        content: "Feasibility, missing parts and build steps for this project.",
      },
      { property: "og:title", content: "Project details — SECOND LIFE" },
      {
        property: "og:description",
        content: "Feasibility, missing parts and build steps for this project.",
      },
    ],
  }),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { id } = Route.useParams();
  const router = useRouter();
  const navigate = useNavigate();
  const { projects, inventory, progress, startProject, toggleStep, completeProject } = useStore();
  const p = projects.find((x) => x.id === id);

  if (!p)
    return (
      <Empty title="Project not found">
        <Link to="/projects" className="font-semibold text-primary">
          Back to projects
        </Link>
      </Empty>
    );

  const f = feasibility(p, inventory);
  const st = progress[p.id] ?? { status: "not-started" as const, done: [] };
  const pct = Math.round((st.done.length / p.steps.length) * 100);

  return (
    <div className="space-y-6">
      <button
        onClick={() => router.history.back()}
        className="inline-flex min-h-10 items-center gap-2 rounded-md px-2 text-sm font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <IconBack /> Back
      </button>
      <div>
        <div className="flex flex-wrap gap-2">
          <Tag tone="outline">{p.difficulty}</Tag>
          <Tag tone="outline">{p.hours} hours</Tag>
        </div>
        <h1 className="mt-2 text-2xl font-bold md:text-3xl">{p.name}</h1>
        <p className="mt-1 max-w-prose text-muted-foreground">{p.summary}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <Card className="space-y-4">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Feasibility score</p>
              <p className="text-4xl font-bold">{f.score}%</p>
            </div>
            <p className="text-right text-sm text-muted-foreground">
              You own {f.have.length} of {p.required.length} parts
            </p>
          </div>
          <Meter value={f.score} />
          <ul className="space-y-2">
            {p.required.map((part) => {
              const has = f.have.includes(part);
              return (
                <li
                  key={part}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border p-3"
                >
                  <span className="flex items-center gap-2 text-sm font-medium">
                    {has ? (
                      <IconCheck className="text-primary" />
                    ) : (
                      <IconAlert className="text-warn-foreground" />
                    )}
                    {part}
                  </span>
                  {has ? (
                    <span className="text-xs text-muted-foreground">In your drawer</span>
                  ) : (
                    <Link
                      to="/marketplace"
                      search={{ part }}
                      className="inline-flex min-h-9 items-center gap-1 rounded-md bg-warn px-3 text-xs font-semibold text-warn-foreground hover:opacity-90"
                    >
                      <IconMarket width={16} height={16} /> Find on marketplace
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
          <p className="text-xs text-muted-foreground">
            {f.score === 100
              ? "You have everything — this project is buildable now."
              : "Get the missing parts from a fellow student to unlock this build."}
          </p>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Build progress</h2>
            {st.status === "completed" ? (
              <Tag tone="dark">Completed</Tag>
            ) : st.status === "in-progress" ? (
              <Tag>{pct}% done</Tag>
            ) : (
              <Tag tone="outline">Not started</Tag>
            )}
          </div>
          {st.status === "not-started" ? (
            <div className="space-y-3">
              <p className="text-sm text-muted-foreground">
                {p.steps.length} steps · approx. {p.hours} hours
              </p>
              <button
                disabled={f.score < 100}
                onClick={() => {
                  startProject(p.id);
                  toast.success("Project started");
                }}
                className={`${btn.primary} w-full`}
              >
                Begin project
              </button>
              {f.score < 100 && (
                <p className="text-xs text-muted-foreground">Collect the missing parts first.</p>
              )}
            </div>
          ) : (
            <>
              <Meter value={pct} />
              <ul className="space-y-2">
                {p.steps.map((s, i) => {
                  const done = st.done.includes(i);
                  return (
                    <li key={s}>
                      <button
                        onClick={() => toggleStep(p.id, i)}
                        disabled={st.status === "completed"}
                        aria-pressed={done}
                        className={cn(
                          "flex min-h-11 w-full items-center gap-3 rounded-md border p-3 text-left text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          done
                            ? "border-secondary bg-secondary/50"
                            : "border-border hover:bg-muted",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-6 w-6 shrink-0 place-items-center rounded border",
                            done
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-muted-foreground",
                          )}
                        >
                          {done && <IconCheck width={14} height={14} />}
                        </span>
                        <span className={cn(done && "line-through text-muted-foreground")}>
                          {i + 1}. {s}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              {st.status === "completed" ? (
                <Link to="/impact" className={`${btn.primary} w-full`}>
                  See your impact
                </Link>
              ) : (
                <button
                  onClick={() => {
                    completeProject(p.id);
                    toast.success(`${p.name} complete — ${p.kgDiverted} kg kept out of landfill`);
                    navigate({ to: "/impact" });
                  }}
                  className={`${btn.primary} w-full`}
                >
                  Mark as complete
                </button>
              )}
            </>
          )}
          <div className="rounded-md bg-muted p-3 text-sm">
            Completing this saves <strong>{p.kgDiverted} kg</strong> e-waste and{" "}
            <strong>{p.co2Kg} kg CO₂e</strong>.
          </div>
        </Card>
      </div>
    </div>
  );
}
