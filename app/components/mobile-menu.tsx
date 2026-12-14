"use client";

import type { ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <details
      className="site-mobile-nav"
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !event.currentTarget.open) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector("summary")?.focus();
      }}
    >
      <summary aria-label="Navigation menu">
        <span />
        <span />
        <span />
      </summary>
      {children}
    </details>
  );
}
