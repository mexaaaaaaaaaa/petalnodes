import * as React from "react";
import { footerConfig } from "@/content";
import { EntryCurtain } from "./EntryCurtain";
import { Nav } from "./Nav";
import { PetalMark } from "./PetalMark";
import { ScrollReveal } from "./ScrollReveal";

const DoodleCrewFooter = React.lazy(
  () => import("@/components/ui/doodle-crew-footer"),
);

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
      <React.Suspense
        fallback={<div aria-hidden="true" className="h-[720px] bg-[#f7f1e5]" />}
      >
        <DoodleCrewFooter
          wordmark={footerConfig.wordmark}
          brand={footerConfig.brand}
          blurb={footerConfig.blurb}
          tagline={footerConfig.tagline}
          columns={footerConfig.columns}
          actions={footerConfig.actions}
          copyright={footerConfig.copyright}
          legal={footerConfig.legal}
          socials={footerConfig.socials}
          crew={footerConfig.crew}
          doodles={footerConfig.doodles}
          doodleCount={footerConfig.doodleCount}
          palette={{ background: "#f7f1e5", ink: "#251a30", accent: "#d81e5b" }}
          fontFamily="'Bricolage Grotesque', sans-serif"
          serifFamily="'Fraunces', Georgia, serif"
          tracking={-0.03}
          height="720px"
          logo={<PetalMark size={24} className="text-blossom-600" />}
        />
      </React.Suspense>
      {import.meta.env?.DEV && DevTodoBadgeLazy && (
        <React.Suspense fallback={null}>
          <DevTodoBadgeLazy />
        </React.Suspense>
      )}
    </div>
  );
}
