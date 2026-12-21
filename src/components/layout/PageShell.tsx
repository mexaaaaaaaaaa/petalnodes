import * as React from "react";
import { CleanFooter } from "./CleanFooter";
import { EntryCurtain } from "./EntryCurtain";
import { Nav } from "./Nav";
import { ScrollReveal } from "./ScrollReveal";

const DevTodoBadgeLazy =
  typeof import.meta.env !== "undefined" && import.meta.env.DEV
    ? React.lazy(() =>
        import("./DevTodoBadge").then((m) => ({ default: m.DevTodoBadge })),
      )
    : null;

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-surface relative min-h-screen overflow-x-clip text-ink">
      <EntryCurtain />
      <ScrollReveal />
      <Nav />
      <main id="main-content">{children}</main>
      <CleanFooter />
      {import.meta.env?.DEV && DevTodoBadgeLazy && (
        <React.Suspense fallback={null}>
          <DevTodoBadgeLazy />
        </React.Suspense>
      )}
    </div>
  );
}
