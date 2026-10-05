import { Link } from "@tanstack/react-router";

import { IconArrow } from "@/components/icons";
import "./not-found.css";

const BADGE_TEXT = "SECOND LIFE · REUSE · BUILD · MAKE AN IMPACT · ";
const CIRCUIT_BOARD = "/assets/circuit-board.jpg";

/**
 * Catch-all not-found screen. Rendered by the root `notFoundComponent` and by
 * the `$.tsx` splat route, so every unmatched URL lands here.
 */
export function NotFoundPage() {
  return (
    <main
      data-not-found=""
      className="flex min-h-screen flex-col items-center justify-center bg-[#1F2A22] px-5 py-16 text-center"
    >
      <div className="not-found-photo relative w-full max-w-[420px]">
        <div className="relative mx-auto w-[85%] rotate-[4.5deg] sm:w-[380px]">
          <div className="relative overflow-hidden rounded-[3px] border-[12px] border-white shadow-[0_34px_70px_-26px_rgba(0,0,0,0.95)]">
            <img
              src={CIRCUIT_BOARD}
              alt="Circuit board with capacitors and chips"
              width={1200}
              height={1500}
              loading="eager"
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          {/* Circular seal overlapping the frame's top-left corner. */}
          <div className="not-found-badge absolute -left-7 -top-7 h-20 w-20 sm:h-24 sm:w-24">
            <svg viewBox="0 0 120 120" className="h-full w-full">
              <defs>
                <path id="notFoundSeal" d="M60,60 m-49,0 a49,49 0 1,1 98,0 a49,49 0 1,1 -98,0" />
              </defs>
              <text className="fill-white font-serif text-[7.5px] tracking-[0.16em]">
                <textPath href="#notFoundSeal">{BADGE_TEXT}</textPath>
              </text>
            </svg>
          </div>

          {/* Postage cancellation mark straddling the right edge. */}
          <div className="absolute -right-3 top-1/2 h-[58%] w-10 -translate-y-1/2 text-neutral-600">
            <svg
              viewBox="0 0 60 110"
              className="h-full w-full"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M8 30c8-8 14 8 22 0s14 8 22 0" />
              <path d="M8 55c8-8 14 8 22 0s14 8 22 0" />
              <path d="M8 80c8-8 14 8 22 0s14 8 22 0" />
            </svg>
          </div>
        </div>
      </div>

      <h1 className="mt-14 max-w-[800px] font-dot text-2xl leading-snug text-[#EDF5E8] sm:text-4xl md:text-5xl">
        (404) Looks like the page you&apos;re looking for got lost somewhere.
      </h1>

      <Link
        to="/"
        className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#E5E5E5] px-7 text-sm font-semibold text-[#0A0A0A] transition hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
      >
        Back to Home <IconArrow width={16} height={16} />
      </Link>
    </main>
  );
}

export default NotFoundPage;
