import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { btn, Card, Empty, PageHeader, Tag } from "@/components/ui-kit";
import { IconPlus, IconX } from "@/components/icons";
import { feasibility, useStore } from "@/lib/store";
import { componentCategories, type Component } from "@/lib/placeholder-data";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "My Components — SECOND LIFE" },
      {
        name: "description",
        content: "The unused electronic components in your drawer, ready for reuse.",
      },
      { property: "og:title", content: "My Components — SECOND LIFE" },
      {
        property: "og:description",
        content: "The unused electronic components in your drawer, ready for reuse.",
      },
    ],
  }),
  component: InventoryPage,
});

const field =
  "min-h-11 w-full rounded-md border border-input bg-background px-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/40";

function InventoryPage() {
  const { inventory, projects, removeComponent } = useStore();
  const [open, setOpen] = useState(false);

  const usedIn = (name: string) =>
    projects.filter((p) => p.required.includes(name) && feasibility(p, inventory).score > 0).length;

  return (
    <div>
      <PageHeader
        title="My components"
        sub="Everything here counts toward your project matches."
        action={
          <button className={btn.primary} onClick={() => setOpen(true)}>
            <IconPlus /> Add component
          </button>
        }
      />
      {inventory.length === 0 ? (
        <Empty title="Your drawer is empty">Add an unused part to start finding projects.</Empty>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {inventory.map((c) => (
            <Card key={c.id} className="flex flex-col">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="font-semibold">{c.name}</h2>
                  <p className="text-sm text-muted-foreground">{c.category}</p>
                </div>
                <button
                  aria-label={`Remove ${c.name}`}
                  onClick={() => {
                    removeComponent(c.id);
                    toast(`${c.name} removed`);
                  }}
                  className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <IconX />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Tag>{c.condition}</Tag>
                <Tag tone="outline">Qty {c.qty}</Tag>
              </div>
              <Link
                to="/projects"
                className="mt-4 text-sm font-semibold text-primary hover:underline"
              >
                Used in {usedIn(c.name)} project{usedIn(c.name) === 1 ? "" : "s"} →
              </Link>
            </Card>
          ))}
        </div>
      )}
      {open && <AddModal onClose={() => setOpen(false)} />}
    </div>
  );
}

function AddModal({ onClose }: { onClose: () => void }) {
  const { addComponent } = useStore();
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>(componentCategories[0] ?? "Sensors");
  const [condition, setCondition] = useState<Component["condition"]>("Good");
  const [qty, setQty] = useState(1);
  const [error, setError] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError("Give the component a name.");
    addComponent({ name: name.trim(), category, condition, qty, weightG: 15 });
    toast.success(`${name.trim()} added to your drawer`);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-30 flex items-end justify-center bg-foreground/50 p-0 sm:items-center sm:p-4"
      onClick={onClose}
    >
      <form
        onSubmit={submit}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-title"
        className="max-h-[90vh] w-full space-y-4 overflow-y-auto rounded-t-xl bg-card p-6 sm:max-w-md sm:rounded-lg"
      >
        <div className="flex items-center justify-between">
          <h2 id="add-title" className="text-lg font-semibold">
            Add a component
          </h2>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="grid h-9 w-9 place-items-center rounded-md hover:bg-muted"
          >
            <IconX />
          </button>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="cname" className="text-sm font-medium">
            Component name
          </label>
          <input
            id="cname"
            autoFocus
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder="e.g. L298N Motor Driver"
            className={field}
            aria-invalid={!!error}
          />
          {error && <p className="text-sm text-destructive">{error}</p>}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="ccat" className="text-sm font-medium">
              Category
            </label>
            <select
              id="ccat"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={field}
            >
              {componentCategories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="ccond" className="text-sm font-medium">
              Condition
            </label>
            <select
              id="ccond"
              value={condition}
              onChange={(e) => setCondition(e.target.value as Component["condition"])}
              className={field}
            >
              <option>Like new</option>
              <option>Good</option>
              <option>Used</option>
            </select>
          </div>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="cqty" className="text-sm font-medium">
            Quantity
          </label>
          <input
            id="cqty"
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Math.max(1, Number(e.target.value)))}
            className={field}
          />
        </div>
        <div className="flex gap-3 pt-2">
          <button type="button" onClick={onClose} className={`${btn.secondary} flex-1`}>
            Cancel
          </button>
          <button type="submit" className={`${btn.primary} flex-1`}>
            Add to drawer
          </button>
        </div>
      </form>
    </div>
  );
}
