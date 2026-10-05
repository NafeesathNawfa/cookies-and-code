import { createFileRoute } from "@tanstack/react-router";

import { NotFoundPage } from "@/components/not-found";

const TITLE = "404 · Page not found | Second Life";

/**
 * Root-level splat route: matches every URL no other route claims, so unknown
 * paths render the 404 screen instead of a blank outlet. `notFoundComponent` on
 * the root route points at the same component for loaders that call notFound().
 */
export const Route = createFileRoute("/$")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: "This Second Life page could not be found." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: TITLE },
      { property: "og:type", content: "website" },
    ],
  }),
  component: NotFoundPage,
});
