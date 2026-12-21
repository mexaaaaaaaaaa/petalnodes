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
  const [hidden, setHidden] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const lastYRef = React.useRef(0);

  React.useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastYRef.current;
      setScrolled(y > 24);
      if (y <= 40 || sheetOpen) setHidden(false);
      else if (delta > 8) setHidden(true);
      else if (delta < -8) setHidden(false);
      lastYRef.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [sheetOpen]);

  React.useEffect(() => {
    setSheetOpen(false);
  }, [location.pathname]);

  const isDev = Boolean(import.meta.env?.DEV);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-transform duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]",
        hidden ? "-translate-y-[130%]" : "translate-y-0",
      )}
    >
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-6 lg:px-8">
        <div
          className={cn(
            "flex items-center justify-between gap-4 rounded-full px-4 py-2.5 transition-all duration-300",
            scrolled
              ? "border border-ink/10 bg-[#f7f1e5] shadow-[0_16px_40px_-24px_rgba(43,34,48,0.45)] lg:bg-[#f7f1e5]/85 lg:backdrop-blur-xl"
              : "border border-transparent bg-transparent",
          )}
        >
          <Link
            to="/"
            onClick={() => setSheetOpen(false)}
            className="group flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full focus-visible:outline-2 focus-visible:outline-blossom-600 focus-visible:outline-offset-4"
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
              className="hidden sm:inline-flex"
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
