import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { StoreProvider, useImpact } from "../lib/store";
import { demoUser } from "../lib/placeholder-data";
import { Toaster } from "../components/ui/sonner";
import { Dock, DockIcon, DockItem, DockLabel } from "../components/ui/dock";
import { NotFoundPage } from "../components/not-found";
import {
  IconBuild,
  IconChip,
  IconGrid,
  IconHome,
  IconLeaf,
  IconLoop,
  IconMarket,
  IconSpark,
} from "../components/icons";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "SECOND LIFE — Reuse. Build. Make an Impact." },
      {
        name: "description",
        content: "Campus circular electronics: turn unused components into projects.",
      },
      { property: "og:title", content: "SECOND LIFE — Reuse. Build. Make an Impact." },
      {
        property: "og:description",
        content: "Campus circular electronics: turn unused components into projects.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=DotGothic16&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundPage,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth scroll-pt-20">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

const nav = [
  { to: "/dashboard", label: "Home", full: "Home", Icon: IconHome },
  { to: "/inventory", label: "Components", full: "My Components", Icon: IconChip },
  { to: "/projects", label: "Projects", full: "Projects", Icon: IconBuild },
  { to: "/marketplace", label: "Market", full: "Marketplace", Icon: IconMarket },
  { to: "/ideas", label: "AI Ideas", full: "AI Ideas", Icon: IconSpark },
  { to: "/browse", label: "Categories", full: "Categories", Icon: IconGrid },
  { to: "/impact", label: "Impact", full: "Impact", Icon: IconLeaf },
] as const;

const tile =
  "grid h-full w-full place-items-center rounded-xl border border-border/60 bg-secondary/70 text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** Primary persistent navigation. Magnifies on hover, tooltips carry the label. */
function DockNav() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="pointer-events-auto max-w-full">
        <Dock>
          {nav.map(({ to, label, full, Icon }) => (
            <DockItem key={to}>
              <DockIcon className="h-full">
                <Link
                  to={to}
                  aria-label={full}
                  activeOptions={{ exact: to === "/dashboard" }}
                  activeProps={{
                    className: `${tile} border-transparent bg-foreground text-secondary`,
                  }}
                  className={tile}
                >
                  <Icon className="h-1/2 w-1/2" />
                </Link>
              </DockIcon>
              <DockLabel>{full}</DockLabel>
            </DockItem>
          ))}
        </Dock>
      </div>
    </div>
  );
}

function TopBar() {
  const { kg } = useImpact();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between gap-3 border-b border-border bg-background/90 px-4 backdrop-blur md:px-8">
      <Link to="/dashboard" className="flex items-center gap-2.5">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-foreground text-secondary">
          <IconLoop width={16} height={16} />
        </span>
        <span>
          <span className="block text-sm font-bold leading-tight tracking-tight">SECOND LIFE</span>
          <span className="hidden text-[11px] text-muted-foreground sm:block">
            Reuse. Build. Make an Impact.
          </span>
        </span>
      </Link>
      <div className="flex items-center gap-3">
        <div className="rounded-md bg-primary px-3 py-1.5 text-right text-primary-foreground">
          <p className="text-[10px] uppercase tracking-wider text-secondary">E-waste diverted</p>
          <p className="text-sm font-bold leading-tight">{kg.toFixed(1)} kg</p>
        </div>
        <div className="hidden text-sm sm:block">
          <p className="font-semibold leading-tight">{demoUser.name}</p>
          <p className="text-[11px] text-muted-foreground">{demoUser.year}</p>
        </div>
        <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-sm font-bold text-foreground">
          {demoUser.name.charAt(0)}
        </span>
      </div>
    </header>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  // The marketing landing page and the sign-in page both bring their own chrome,
  // so they skip the app shell and the dock.
  const isStandalone = pathname === "/" || pathname === "/signin";

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        {isStandalone ? (
          <Outlet />
        ) : (
          <div className="min-h-screen">
            <TopBar />
            <main className="mx-auto w-full max-w-6xl px-4 pb-44 pt-6 md:px-8 md:pt-10">
              <Outlet />
            </main>
            <DockNav />
          </div>
        )}
        <Toaster />
      </StoreProvider>
    </QueryClientProvider>
  );
}
