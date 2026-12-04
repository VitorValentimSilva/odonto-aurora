import { Container } from "@/components/container";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { getSite } from "@/lib/i18n";

import { Counter } from "./counter";

export async function Stats() {
  const site = await getSite();
  const { stats } = site;

  return (
    <section aria-labelledby="stats-title" className="py-12 sm:py-16">
      <Container>
        <Card
          variant="brand"
          className="relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12"
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(circle,color-mix(in_oklch,var(--glow-warm)_45%,transparent),transparent_65%)]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(var(--primary-foreground)_1px,transparent_1px)] bg-size-[22px_22px] opacity-[0.07]"
          />

          <div className="relative">
            <p className="text-center text-xs font-semibold tracking-wide text-primary-foreground/80 uppercase">
              {stats.heading.eyebrow}
            </p>

            <h2
              id="stats-title"
              className="mx-auto mt-2 max-w-xl text-center text-2xl font-bold sm:text-3xl"
            >
              {stats.heading.title}
            </h2>

            <Stagger
              as="ul"
              className="mt-10 grid grid-cols-2 gap-y-8 lg:grid-cols-4 lg:divide-x lg:divide-primary-foreground/15"
            >
              {stats.items.map((stat) => (
                <StaggerItem
                  as="li"
                  key={stat.label}
                  className="flex flex-col items-center px-2 text-center"
                >
                  <span className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
                    <Counter stat={stat} locale={site.lang} />
                  </span>

                  <span className="mt-1.5 text-sm text-balance text-primary-foreground/80 sm:text-base">
                    {stat.label}
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </Card>
      </Container>
    </section>
  );
}
