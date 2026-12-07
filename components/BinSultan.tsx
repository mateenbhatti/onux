import Image from 'next/image';
import { binSultan, asset } from '@/data/siteContent';
import Reveal from './ui/Reveal';

export default function BinSultan() {
  return (
    <section id="bin-sultan" className="scroll-mt-24 bg-charcoal py-28 text-white sm:py-36">
      <div className="mx-auto max-w-edge px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Brand copy */}
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-ultra text-gold">
                {binSultan.eyebrow}
              </p>
              <a
                href={binSultan.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-block"
              >
                <h2 className="font-display text-5xl font-semibold leading-[0.98] tracking-tightest text-white transition-colors group-hover:text-gold sm:text-6xl">
                  {binSultan.name}
                </h2>
              </a>
              <p className="mt-6 font-serif text-2xl italic leading-snug text-gold sm:text-3xl">
                {binSultan.tagline}
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="mt-10 max-w-xl text-xl leading-relaxed text-white/90 sm:text-2xl">
                {binSultan.lead}
              </p>
            </Reveal>
            <div className="mt-6 space-y-5">
              {binSultan.paragraphs.map((p, i) => (
                <Reveal key={i} delay={0.12 + i * 0.05}>
                  <p className="max-w-xl text-[15px] leading-relaxed text-white/60">
                    {p}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-3">
                <a
                  href={binSultan.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-6 py-3 text-[13px] font-semibold tracking-wide text-charcoal transition-colors hover:bg-gold"
                >
                  Visit Bin Sultan
                  <span aria-hidden>↗</span>
                </a>
                <a
                  href="#quote"
                  className="inline-flex rounded-full border border-white/25 px-6 py-3 text-[13px] font-semibold tracking-wide text-white transition-colors hover:border-white/60"
                >
                  Request a Quote
                </a>
              </div>
            </Reveal>
          </div>

          {/* Product photo */}
          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <a
                href={binSultan.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Bin Sultan Rice website"
                className="group block"
              >
                <figure className="relative mx-auto max-w-md overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-2xl transition-transform duration-500 ease-expo group-hover:-translate-y-1">
                  <Image
                    src={asset(binSultan.image)}
                    alt={binSultan.imageAlt}
                    width={1024}
                    height={1536}
                    className="h-auto w-full"
                    sizes="(max-width: 1024px) 90vw, 40vw"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/55 to-transparent px-6 pb-5 pt-16 text-[11px] font-semibold uppercase tracking-ultra text-white/90">
                    {binSultan.imageCaption}
                    <span aria-hidden className="text-gold">↗</span>
                  </figcaption>
                </figure>
              </a>
            </Reveal>
          </div>
        </div>

        {/* Brand pillars */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {binSultan.points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.06} className="bg-charcoal p-8">
              <span className="font-serif text-lg text-gold tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold tracking-tight text-white">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">
                {point.body}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
