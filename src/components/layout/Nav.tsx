import * as React from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { brand, isTodo, links, nav } from "@/content";
import { StickerButton } from "@/components/sketch";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { PetalMark } from "./PetalMark";

export function Nav() {
  const location = useLocation();
  const [scrolled, setScrolled] = React.useState(false);
  const [inStory, setInStory] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);

  // Singular-site behaviour: the header disappears while the pinned
  // story plays and returns for the sections below. On mobile the
  // hamburger stays reachable; logo/links/CTA fade away.
  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      if (location.pathname !== "/" || sheetOpen) {
        setInStory(false);
        return;
      }
      const story = document.getElementById("story");
      if (!story) {
        setInStory(false);
        return;
      }
      const end = story.offsetTop + story.offsetHeight - window.innerHeight * 1.05;
      setInStory(y > window.innerHeight * 0.6 && y < end);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sheetOpen, location.pathname]);

  React.useEffect(() => {
    setSheetOpen(false);
  }, [location.pathname]);

  const isDev = Boolean(import.meta.env?.DEV);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40",
      )}
    >
      {/* Cream fade behind the pill so page content (e.g. the curved
          marquee) never shows above/beside the sticky header */}
      {scrolled && !inStory ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[84px] bg-gradient-to-b from-[#fbf3e4] via-[#fbf3e4]/95 to-transparent"
        />
      ) : null}
      <div className="relative mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-500",
            inStory
              ? "border border-transparent bg-transparent shadow-none lg:-translate-y-[140%] lg:opacity-0 lg:pointer-events-none"
              : scrolled
                ? "border border-ink/10 bg-[#fbf3e4] shadow-[0_16px_40px_-24px_rgba(43,34,48,0.45)] lg:bg-[#fbf3e4]/85 lg:backdrop-blur-xl"
                : "border border-transparent bg-transparent",
          )}
        >
          <Link
            to="/"
            onClick={() => setSheetOpen(false)}
            className={cn("group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-blossom-600 focus-visible:outline-offset-4", inStory && "pointer-events-none opacity-0 lg:opacity-100")}
          >
            <PetalMark
              size={28}
              className="text-blossom-600 transition-transform duration-500 group-hover:rotate-[72deg]"
            />
            <span className="font-display-tight text-xl lowercase text-ink">
              {brand.logoText}
            </span>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-6 text-[14px] font-medium text-ink-soft lg:flex xl:gap-7"
          >
            {nav.routeItems.map((item) => {
              const active =
                item.to === "/"
                  ? location.pathname === "/"
                  : location.pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={cn(
                    "relative shrink-0 nav-squiggle whitespace-nowrap py-1 transition-colors hover:text-ink",
                    "after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:origin-left after:rounded-full after:bg-blossom-600 after:transition-transform after:duration-300",
                    active
                      ? "font-semibold text-ink after:scale-x-100"
                      : "after:scale-x-0 hover:after:scale-x-100",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
            {nav.externalItems.map((item) => {
              const todo = isTodo(item.href);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (todo) e.preventDefault();
                  }}
                  title={todo && isDev ? "TODO: link" : undefined}
                  className="inline-flex shrink-0 items-center gap-0.5 nav-squiggle whitespace-nowrap py-1 transition-colors hover:text-ink"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <StickerButton
              href={nav.ctaHref}
              external
              variant="dark"
              size="sm"
              className={cn("hidden transition-opacity duration-500 sm:inline-flex", inStory && "pointer-events-none opacity-0")}
            >
              {nav.ctaLabel}
            </StickerButton>

            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open menu"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition hover:bg-white lg:hidden"
                >
                  <Menu className="h-5 w-5" aria-hidden="true" />
                </button>
              </SheetTrigger>
              <SheetContent>
                <SheetTitle className="mb-2 flex items-center gap-2.5">
                  <PetalMark size={26} className="text-blossom-400" />
                  <span className="font-display-tight text-2xl lowercase">
                    {brand.logoText}
                  </span>
                </SheetTitle>
                <p className="mb-8 text-sm text-ink-soft">
                  {brand.oneLiner}
                </p>
                <nav
                  aria-label="Mobile"
                  className="flex flex-1 flex-col overflow-y-auto"
                >
                  {nav.routeItems.map((item, i) => {
                    const active =
                      item.to === "/"
                        ? location.pathname === "/"
                        : location.pathname.startsWith(item.to);
                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setSheetOpen(false)}
                        style={{ "--link-index": i } as React.CSSProperties}
                        className={cn(
                          "sheet-link border-b border-ink/10 py-3.5 font-display text-[26px] font-bold leading-tight text-ink transition-colors hover:text-blossom-600",
                          active && "text-blossom-600",
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                  {nav.externalItems.map((item, i) => {
                    const todo = isTodo(item.href);
                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => {
                          if (todo) e.preventDefault();
                          setSheetOpen(false);
                        }}
                        style={
                          {
                            "--link-index": nav.routeItems.length + i,
                          } as React.CSSProperties
                        }
                        className="sheet-link inline-flex items-center gap-2 border-b border-ink/10 py-3.5 font-display text-[26px] font-bold leading-tight text-ink transition-colors hover:text-blossom-600"
                      >
                        {item.label}
                        <ArrowUpRight className="h-5 w-5 opacity-60" aria-hidden="true" />
                      </a>
                    );
                  })}
                </nav>
                <div className="space-y-2.5 pt-6">
                  <StickerButton
                    href={nav.ctaHref}
                    external
                    variant="primary"
                    size="lg"
                    className="w-full"
                    onClick={() => setSheetOpen(false)}
                  >
                    {nav.ctaLabel}
                  </StickerButton>
                  <StickerButton
                    href={links.gamePanel}
                    external
                    variant="outline"
                    size="md"
                    className="w-full"
                    onClick={() => setSheetOpen(false)}
                  >
                    Game Panel
                  </StickerButton>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
