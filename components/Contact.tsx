import { contact, site } from '@/data/siteContent';
import Reveal from './ui/Reveal';

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-ivory py-28 sm:py-36">
      <div className="mx-auto max-w-edge px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-[11px] font-semibold uppercase tracking-ultra text-gold-deep">
                {contact.eyebrow}
              </p>
              <h2 className="mt-6 font-display text-4xl font-semibold leading-[1.02] tracking-tightest text-charcoal sm:text-5xl">
                {contact.title}
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-charcoal-soft">
                {contact.intro}
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {/* Offices */}
            <div className="grid gap-8 sm:grid-cols-2">
              {contact.offices.map((office) => (
                <Reveal key={office.label}>
                  <p className="text-[11px] font-semibold uppercase tracking-ultra text-gold-deep">
                    {office.label}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-charcoal">
                    {office.address}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Phone / email */}
            <dl className="mt-10 divide-y divide-line border-t border-line">
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-ultra text-charcoal-muted">
                  Phone
                </dt>
                <dd className="text-right">
                  {contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                      className="block text-[15px] font-medium text-charcoal transition-colors hover:text-rice-green"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-ultra text-charcoal-muted">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-[15px] font-medium text-charcoal transition-colors hover:text-rice-green"
                  >
                    {contact.email}
                  </a>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <dt className="text-[11px] font-semibold uppercase tracking-ultra text-charcoal-muted">
                  Website
                </dt>
                <dd>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[15px] font-medium text-charcoal transition-colors hover:text-rice-green"
                  >
                    {contact.website}
                  </a>
                </dd>
              </div>
            </dl>

            <a
              href="#quote"
              className="mt-10 inline-flex rounded-full bg-charcoal px-6 py-3 text-[13px] font-semibold tracking-wide text-white transition-colors hover:bg-rice-green"
            >
              Request a Quote
            </a>
          </div>
        </div>

        {/* Google Maps location */}
        <Reveal className="mt-16">
          <div className="overflow-hidden rounded-2xl border border-line bg-white">
            <iframe
              title="Kamran Rice Mill location on Google Maps"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(
                contact.mapQuery,
              )}&z=14&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 sm:h-[380px]"
              allowFullScreen
            />
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p className="text-[13px] text-charcoal-soft">
              {contact.offices[0].address}
            </p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                contact.mapQuery,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 whitespace-nowrap text-[13px] font-semibold tracking-wide text-rice-green underline-offset-4 hover:underline"
            >
              View on Google Maps →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
