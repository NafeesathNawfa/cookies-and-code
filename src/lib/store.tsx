import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  ideaPool,
  projects as baseProjects,
  starterInventory,
  type Component,
  type Project,
} from "./placeholder-data";

export type ProjectStatus = "not-started" | "in-progress" | "completed";
type Progress = { status: ProjectStatus; done: number[] };

type Store = {
  inventory: Component[];
  projects: Project[];
  progress: Record<string, Progress>;
  requested: string[];
  addComponent: (c: Omit<Component, "id">) => void;
  removeComponent: (id: string) => void;
  acquire: (part: string) => void;
  request: (part: string) => void;
  startProject: (id: string) => void;
  toggleStep: (id: string, step: number) => void;
  completeProject: (id: string) => void;
  generateIdea: () => Project;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [inventory, setInventory] = useState<Component[]>(starterInventory);
  const [projects, setProjects] = useState<Project[]>(baseProjects);
  const [progress, setProgress] = useState<Record<string, Progress>>({});
  const [requested, setRequested] = useState<string[]>([]);
  const [ideaIdx, setIdeaIdx] = useState(0);

  const store = useMemo<Store>(
    () => ({
      inventory,
      projects,
      progress,
      requested,
      addComponent: (c) => {
        setInventory((inv) => {
          const existing = inv.find((i) => i.name.toLowerCase() === c.name.toLowerCase());
          if (existing) return inv.map((i) => (i === existing ? { ...i, qty: i.qty + c.qty } : i));
          return [...inv, { ...c, id: `c${Date.now()}` }];
        });
      },
      removeComponent: (id) => setInventory((inv) => inv.filter((i) => i.id !== id)),
      acquire: (part) => {
        setInventory((inv) =>
          inv.some((i) => i.name === part)
            ? inv
            : [
                ...inv,
                {
                  id: `c${Date.now()}`,
                  name: part,
                  category: "Marketplace",
                  condition: "Good",
                  qty: 1,
                  weightG: 20,
                },
              ],
        );
        setRequested((r) => r.filter((p) => p !== part));
      },
      request: (part) => setRequested((r) => (r.includes(part) ? r : [...r, part])),
      startProject: (id) =>
        setProgress((p) => ({ ...p, [id]: { status: "in-progress", done: p[id]?.done ?? [] } })),
      toggleStep: (id, step) =>
        setProgress((p) => {
          const cur = p[id] ?? { status: "in-progress", done: [] };
          const done = cur.done.includes(step)
            ? cur.done.filter((s) => s !== step)
            : [...cur.done, step];
          return {
            ...p,
            [id]: { status: cur.status === "completed" ? "completed" : "in-progress", done },
          };
        }),
      completeProject: (id) =>
        setProgress((p) => {
          const proj = projects.find((x) => x.id === id);
          return {
            ...p,
            [id]: { status: "completed", done: proj ? proj.steps.map((_, i) => i) : [] },
          };
        }),
      generateIdea: () => {
        const base = ideaPool[ideaIdx % ideaPool.length]!;
        const idea: Project = { ...base, id: `idea-${Date.now()}` };
        setIdeaIdx((i) => i + 1);
        setProjects((ps) => [...ps, idea]);
        return idea;
      },
    }),
    [inventory, projects, progress, requested, ideaIdx],
  );

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore must be used inside StoreProvider");
  return s;
}

export function feasibility(project: Project, inventory: Component[]) {
  const owned = new Set(inventory.map((i) => i.name.toLowerCase()));
  const have = project.required.filter((r) => owned.has(r.toLowerCase()));
  const missing = project.required.filter((r) => !owned.has(r.toLowerCase()));
  return { have, missing, score: Math.round((have.length / project.required.length) * 100) };
}

export function useImpact() {
  const { projects, progress, inventory } = useStore();
  const completed = projects.filter((p) => progress[p.id]?.status === "completed");
  const kg = completed.reduce((s, p) => s + p.kgDiverted, 0);
  const co2 = completed.reduce((s, p) => s + p.co2Kg, 0);
  const parts = completed.reduce((s, p) => s + p.required.length, 0);
  const inStock = inventory.reduce((s, i) => s + i.qty, 0);
  return { completed, kg, co2, parts, inStock, money: parts * 150 };
}
