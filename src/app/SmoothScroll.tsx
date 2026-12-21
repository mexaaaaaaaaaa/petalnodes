import * as React from "react";
import { ReactLenis, useLenis } from "lenis/react";
import type Lenis from "lenis";
import { useQualityTier } from "./QualityProvider";

interface SmoothScrollContextValue {
  getLenis: () => Lenis | null;
  scrollToTarget: (target: string | number | HTMLElement, offset?: number) => void;
  scrollToStoryProgress: (progress: number) => void;
}

const SmoothScrollContext = React.createContext<SmoothScrollContextValue>({
  getLenis: () => null,
  scrollToTarget: () => {},
  scrollToStoryProgress: () => {},
});

function LenisRefBridge({
  lenisRef,
}: {
  lenisRef: React.MutableRefObject<Lenis | null>;
}) {
  const lenis = useLenis();
  React.useEffect(() => {
    lenisRef.current = lenis ?? null;
    return () => {
      lenisRef.current = null;
    };
  }, [lenis, lenisRef]);
  return null;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { tier, reducedMotion } = useQualityTier();
  const isStatic = tier === "static" || reducedMotion;
  const lenisRef = React.useRef<Lenis | null>(null);

  const getLenis = React.useCallback(() => lenisRef.current, []);

  const scrollToTarget = React.useCallback(
    (target: string | number | HTMLElement, offset = 0) => {
      const l = lenisRef.current;
      if (l && !isStatic) {
        l.scrollTo(target, { offset, duration: 1.15 });
        return;
      }
      const behavior = reducedMotion ? "auto" : "smooth";
      if (typeof target === "number") {
        window.scrollTo({ top: target + offset, behavior });
      } else {
        const el =
          typeof target === "string"
            ? document.querySelector(target)
            : target;
        if (el instanceof HTMLElement) {
          const top = el.getBoundingClientRect().top + window.scrollY + offset;
          window.scrollTo({ top, behavior });
        }
      }
    },
    [isStatic, reducedMotion],
  );

  const scrollToStoryProgress = React.useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const storyEl = document.getElementById("story");
      if (storyEl) {
        const total = storyEl.offsetHeight - window.innerHeight;
        const top = storyEl.getBoundingClientRect().top + window.scrollY;
        scrollToTarget(total > 0 ? top + total * clamped : top);
      }
    },
    [scrollToTarget],
  );

  const value = React.useMemo(
    () => ({ getLenis, scrollToTarget, scrollToStoryProgress }),
    [getLenis, scrollToTarget, scrollToStoryProgress],
  );

  if (isStatic) {
    return (
      <SmoothScrollContext.Provider value={value}>
        {children}
      </SmoothScrollContext.Provider>
    );
  }

  return (
    <SmoothScrollContext.Provider value={value}>
      <ReactLenis root options={{ autoRaf: true, lerp: 0.085 }}>
        <LenisRefBridge lenisRef={lenisRef} />
        {children}
      </ReactLenis>
    </SmoothScrollContext.Provider>
  );
}

export function useSmoothScroll() {
  return React.useContext(SmoothScrollContext);
}
