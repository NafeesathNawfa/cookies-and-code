import { createFileRoute } from "@tanstack/react-router";
import { inventoryItems } from "../lib/placeholder-data";

export const Route = createFileRoute("/inventory")({
  head: () => ({
    meta: [
      { title: "My Inventory — Cookies & Code" },
      { name: "description", content: "Track the electronics you have collected for reuse." },
      { property: "og:title", content: "My Inventory — Cookies & Code" },
      { property: "og:description", content: "Track the electronics you have collected for reuse." },
    ],
  }),
  component: InventoryPage,
});

function InventoryPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold tracking-tight text-foreground">My inventory</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Items you've collected for reuse or resale.
      </p>
      <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted text-left">
              <th className="px-4 py-3 font-medium text-muted-foreground">Item</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Category</th>
              <th className="px-4 py-3 font-medium text-muted-foreground">Status</th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">Qty</th>
            </tr>
          </thead>
          <tbody>
            {inventoryItems.map((item) => (
              <tr key={item.id} className="border-b border-border last:border-0">
                <td className="px-4 py-3 font-medium text-card-foreground">{item.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{item.category}</td>
                <td className="px-4 py-3">
                  <span className="inline-block rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {item.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-muted-foreground">{item.quantity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
