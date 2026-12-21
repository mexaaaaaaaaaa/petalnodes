import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { brand, footerConfig } from "@/content";
import { PetalMark } from "./PetalMark";

function FooterAnchor({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} className={className}>
        {label}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {label}
    </a>
  );
}

export function CleanFooter() {
  return (
    <footer className="mt-8 bg-[#241a2b] text-[#f7efe6]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-16 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
              <PetalMark size={30} className="text-blossom-400" />
              <span className="font-display-tight text-2xl lowercase">
                {brand.logoText}
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-[#f7efe6]/65">
              {footerConfig.blurb}
            </p>
            <p className="mt-4 font-fraunces-italic text-lg text-blossom-200">
              {footerConfig.tagline}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              {footerConfig.actions.map((action) => (
                <a
                  key={action.label}
                  href={action.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    action.variant === "solid"
                      ? "inline-flex h-11 items-center gap-1.5 rounded-full bg-blossom-600 px-5 text-sm font-semibold text-white transition hover:bg-blossom-400 hover:text-ink"
                      : "inline-flex h-11 items-center gap-1.5 rounded-full border border-white/25 px-5 text-sm font-semibold text-[#f7efe6] transition hover:border-white/60"
                  }
                >
                  {action.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-10 sm:grid-cols-4"
          >
            {footerConfig.columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f7efe6]/45">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <FooterAnchor
                        href={link.href ?? "#"}
                        label={link.label}
                        className="text-[15px] text-[#f7efe6]/80 transition hover:text-white"
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="mt-16 select-none text-center font-display-tight uppercase leading-none tracking-tight text-white/[0.07] text-[13.5vw] lg:text-[10rem]"
        >
          {footerConfig.wordmark}
        </p>

        <div className="mt-4 flex flex-col gap-4 border-t border-white/10 pt-6 text-[13px] text-[#f7efe6]/55 md:flex-row md:items-center md:justify-between">
          <p>{footerConfig.copyright}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {footerConfig.socials.map((s) => (
              <FooterAnchor
                key={s.label}
                href={s.href ?? "#"}
                label={s.label}
                className="transition hover:text-white"
              />
            ))}
            {footerConfig.legal.map((l) => (
              <FooterAnchor
                key={l.label}
                href={l.href ?? "#"}
                label={l.label}
                className="transition hover:text-white"
              />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
