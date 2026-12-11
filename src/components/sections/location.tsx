import { Clock, Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";

import { Container } from "@/components/container";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { cardVariants } from "@/components/ui/card";
import { getSite } from "@/lib/i18n";
import { buildMapEmbedUrl, buildMapsUrl, buildTelUrl } from "@/lib/links";
import { cn } from "@/lib/utils";

/** Keyless Google Maps embed; dark mode inverts the tiles to match the theme. */
function MapEmbed({
  src,
  title,
  caption,
}: {
  src: string;
  title: string;
  caption: string;
}) {
  return (
    <div className="relative h-full min-h-72 overflow-hidden rounded-3xl bg-muted">
      <iframe
        src={src}
        title={title}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0 dark:[filter:invert(0.92)_hue-rotate(180deg)_contrast(0.9)]"
      />

      <p className="absolute bottom-4 left-4 rounded-full bg-card/95 px-3 py-1.5 text-xs font-semibold shadow-soft">
        {caption}
      </p>
    </div>
  );
}

export async function Location() {
  const site = await getSite();
  const { location, address, openingHours, contact, brand, ui } = site;

  return (
    <section
      id={site.sections.location}
      aria-labelledby={`${site.sections.location}-title`}
      className="py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id={`${site.sections.location}-title`}
          {...location.heading}
        />

        <Reveal
          className={cn(
            cardVariants({ variant: "lifted" }),
            "mt-12 grid overflow-hidden rounded-4xl p-3 lg:grid-cols-2",
          )}
        >
          <div className="flex flex-col gap-8 p-5 sm:p-8">
            <div>
              <InfoHeading>
                <MapPin className="size-4" aria-hidden="true" />

                {location.addressTitle}
              </InfoHeading>

              <address className="mt-3 text-lg not-italic">
                <span className="block font-semibold">{brand.name}</span>
                {address.street}
                <br />
                {address.district}, {address.city} – {address.state}
                <br />
                {address.postalCode}
              </address>

              {address.reference && (
                <p className="mt-2 text-sm text-muted-foreground">
                  {address.reference}
                </p>
              )}
            </div>

            <div>
              <InfoHeading>
                <Clock className="size-4" aria-hidden="true" />

                {location.hoursTitle}
              </InfoHeading>

              <dl className="mt-3 divide-y">
                {openingHours.map((h) => (
                  <div
                    key={h.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-foreground/80">{h.label}</dt>

                    <dd className="font-semibold">{h.hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide text-primary uppercase">
                {location.contactTitle}
              </h3>

              <ul className="mt-3 flex flex-col gap-2">
                <li>
                  <a
                    href={buildTelUrl(contact.phone)}
                    className="inline-flex items-center gap-2 hover:text-primary"
                  >
                    <Phone
                      className="size-4 text-muted-foreground"
                      aria-hidden="true"
                    />

                    {contact.whatsappDisplay}
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 break-all hover:text-primary"
                  >
                    <Mail
                      className="size-4 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />

                    {contact.email}
                  </a>
                </li>
              </ul>
            </div>

            <Button
              asChild
              size="xl"
              className="w-full sm:w-auto sm:self-start"
            >
              <a
                href={buildMapsUrl(site)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Navigation aria-hidden="true" />

                {location.directionsCta}

                <span className="sr-only">{ui.externalLinkHint}</span>
              </a>
            </Button>
          </div>

          <MapEmbed
            src={buildMapEmbedUrl(site)}
            title={location.mapTitle}
            caption={location.mapCaption}
          />
        </Reveal>
      </Container>
    </section>
  );
}

function InfoHeading({ children }: { children: ReactNode }) {
  return (
    <h3 className="flex items-center gap-2 text-sm font-semibold tracking-wide text-primary uppercase">
      {children}
    </h3>
  );
}
