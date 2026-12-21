import { Link } from "react-router-dom";
import { links, story } from "@/content";
import { StickerButton } from "@/components/sketch";
import { PetalMark } from "@/components/layout/PetalMark";

/** Readable stacked version for reduced-motion / static quality tier. */
export function StoryStatic() {
  return (
    <section id="story" aria-label="Petalnodes hosting story" className="pt-28">
      {story.chapters.map((ch, i) => (
        <div
          key={ch.id}
          id={`chapter-${ch.id}`}
          className="mx-auto max-w-4xl px-5 py-14 sm:px-8 md:py-20"
        >
          {i === 0 ? (
            <PetalMark size={44} className="mb-8 text-blossom-600" />
          ) : null}
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-blossom-600">
            {ch.kicker ?? ch.eyebrow ?? ch.vineLabel}
          </p>
          {i === 0 ? (
            <h1 className="font-display-tight mt-4 text-5xl text-ink sm:text-6xl">
              {ch.heading}
            </h1>
          ) : (
            <h2 className="font-display-tight mt-4 text-4xl text-ink sm:text-5xl">
              {ch.heading}
            </h2>
          )}
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            {ch.body}
          </p>
          {ch.specs ? (
            <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-x-8 gap-y-4">
              {ch.specs.map((s) => (
                <div key={s.label} className="border-t border-ink/10 pt-3">
                  <dt className="text-[11px] font-bold uppercase tracking-[0.16em] text-ink-soft">
                    {s.label}
                  </dt>
                  <dd className="mt-1 font-display text-lg font-bold text-ink">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
          {i === 0 ? (
            <div className="mt-9 flex flex-wrap gap-3">
              <StickerButton href={links.store} external variant="primary" size="lg">
                {story.heroPrimaryCta}
              </StickerButton>
              <Link
                to="/plans"
                className="sticker-btn h-13 border-ink/15 bg-white px-7 text-base font-semibold text-ink hover:border-ink/30"
              >
                {story.heroSecondaryCta}
              </Link>
            </div>
          ) : null}
        </div>
      ))}
    </section>
  );
}
