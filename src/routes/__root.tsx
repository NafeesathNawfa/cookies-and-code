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
import { IconBuild, IconChip, IconGrid, IconHome, IconLeaf, IconMarket, IconSpark } from "../components/icons";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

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
      { name: "description", content: "Campus circular electronics: turn unused components into projects." },
      { property: "og:title", content: "SECOND LIFE — Reuse. Build. Make an Impact." },
      { property: "og:description", content: "Campus circular electronics: turn unused components into projects." },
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
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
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
  { to: "/dashboard", label: "Home", Icon: IconHome },
  { to: "/inventory", label: "Components", Icon: IconChip },
  { to: "/projects", label: "Projects", Icon: IconBuild },
  { to: "/marketplace", label: "Market", Icon: IconMarket },
  { to: "/impact", label: "Impact", Icon: IconLeaf },
] as const;

function Sidebar() {
  const { kg } = useImpact();
  const item =
    "flex min-h-11 items-center gap-3 rounded-md px-3 text-sm font-medium text-primary-foreground/75 transition hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary";
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-foreground p-4 text-primary-foreground md:flex">
      <Link to="/dashboard" className="mb-8 px-3 pt-2">
        <span className="block text-lg font-bold tracking-tight">SECOND LIFE</span>
        <span className="text-xs text-secondary">Reuse. Build. Make an Impact.</span>
      </Link>
      <nav className="flex flex-col gap-1" aria-label="Main">
        {nav.map(({ to, label, Icon }) => (
          <Link key={to} to={to} className={item} activeProps={{ className: `${item} !bg-primary !text-primary-foreground` }}>
            <Icon /> {label === "Components" ? "My Components" : label === "Market" ? "Marketplace" : label}
          </Link>
        ))}
        <Link to="/ideas" className={item} activeProps={{ className: `${item} !bg-primary !text-primary-foreground` }}>
          <IconSpark /> AI Ideas
        </Link>
        <Link to="/browse" className={item} activeProps={{ className: `${item} !bg-primary !text-primary-foreground` }}>
          <IconGrid /> Categories
        </Link>
      </nav>
      <div className="mt-auto space-y-3">
        <div className="rounded-md bg-primary p-3">
          <p className="text-xs text-secondary">E-waste diverted</p>
          <p className="text-xl font-bold">{kg.toFixed(1)} kg</p>
        </div>
        <div className="flex items-center gap-3 px-1">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-secondary text-sm font-bold text-foreground">J</span>
          <div className="text-sm">
            <p className="font-semibold">{demoUser.name}</p>
            <p className="text-xs text-secondary">{demoUser.year}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function BottomNav() {
  const item = "flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 flex border-t border-border bg-card md:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {nav.map(({ to, label, Icon }) => (
        <Link key={to} to={to} className={item} activeProps={{ className: `${item} !text-foreground font-semibold` }}>
          <Icon /> {label}
        </Link>
      ))}
    </nav>
  );
}

function MobileTop() {
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b border-border bg-background px-4 md:hidden">
      <Link to="/dashboard" className="font-bold tracking-tight">SECOND LIFE</Link>
      <Link to="/ideas" className="inline-flex min-h-10 items-center gap-1 rounded-md px-2 text-sm font-semibold text-primary hover:bg-muted">
        <IconSpark /> AI Ideas
      </Link>
    </header>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isBare = pathname === "/" || pathname === "/signin";

  return (
    <QueryClientProvider client={queryClient}>
      <StoreProvider>
        {isLogin ? (
          <Outlet />
        ) : (
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="min-w-0 flex-1">
              <MobileTop />
              <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 md:px-8 md:pb-12 md:pt-10">
                <Outlet />
              </main>
            </div>
            <BottomNav />
          </div>
        )}
        <Toaster />
      </StoreProvider>
    </QueryClientProvider>
  );
}
