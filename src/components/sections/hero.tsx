import { ArrowRight } from "lucide-react";

import { Container } from "@/components/container";
import { HeroBackdrop } from "@/components/glow";
import { IconTile } from "@/components/icon-tile";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { getSite } from "@/lib/i18n";
import { getIcon } from "@/lib/icons";

import { HeroVisual } from "./hero-visual";

// ? CSS entrance animation: it runs before hydration, which helps LCP.
const enter =
  "animate-in fade-in slide-in-from-bottom-4 duration-700 ease-out fill-mode-both";

// ! The title and subtitle (LCP candidates) only slide;
// ! they must not start at opacity 0.
const enterText =
  "animate-in slide-in-from-bottom-3 duration-700 ease-out fill-mode-both";

export async function Hero() {
  const site = await getSite();
  const { hero } = site;

  return (
    <section
      id={site.sections.home}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24"
    >
      {/* * Background */}
      <HeroBackdrop large />

      <Container className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="flex flex-col items-start">
          <p
            className={`${enter} inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-semibold text-secondary-foreground shadow-soft sm:text-sm`}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-soft-ping rounded-full bg-status-online" />

              <span className="relative inline-flex size-2 rounded-full bg-status-online" />
            </span>

            {hero.badge}
          </p>

          <h1
            id="hero-title"
            className={`${enterText} mt-5 text-[2.5rem] leading-[1.05] font-extrabold [animation-delay:80ms] sm:text-5xl lg:text-6xl xl:text-[4.25rem]`}
          >
            {hero.title}{" "}
            <span className="bg-[linear-gradient(transparent_78%,color-mix(in_oklch,var(--warm)_55%,transparent)_78%,color-mix(in_oklch,var(--warm)_55%,transparent)_92%,transparent_92%)] box-decoration-clone text-primary">
              {hero.highlight}
            </span>
            {hero.titleAfter && <> {hero.titleAfter}</>}
          </h1>

          <p
            className={`${enterText} mt-6 max-w-xl text-lg text-pretty text-muted-foreground [animation-delay:160ms]`}
          >
            {hero.subtitle}
          </p>

          <div
            className={`${enter} mt-8 flex w-full max-w-xl flex-col gap-3 [animation-delay:240ms] sm:flex-row sm:justify-between`}
          >
            <Button asChild size="xl" className="shadow-lift">
              <a href={hero.primaryCta.href}>
                <WhatsAppIcon />

                {hero.primaryCta.label}
              </a>
            </Button>

            <Button
              asChild
              size="xl"
              variant="outline"
              className="group bg-card"
            >
              <a href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}

                <ArrowRight
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </Button>
          </div>

          <ul
            className={`${enter} mt-10 grid w-full max-w-xl grid-cols-3 divide-x divide-primary/20 rounded-3xl border border-primary/25 bg-card/70 py-4 shadow-soft [animation-delay:320ms]`}
          >
            {hero.trustBadges.map((badge) => {
              const Icon = getIcon(badge.icon);

              return (
                <li
                  key={badge.label}
                  className="flex flex-col items-center gap-2 px-2 text-center text-[0.8rem] leading-snug font-medium text-foreground/80 sm:px-4 sm:text-sm"
                >
                  <IconTile tone="accent" size="sm" shape="round">
                    <Icon className="size-4" aria-hidden="true" />
                  </IconTile>

                  {badge.label}
                </li>
              );
            })}
          </ul>
        </div>

        <div className={`${enter} duration-1000 [animation-delay:200ms]`}>
          <HeroVisual />
        </div>
      </Container>
    </section>
  );
}
