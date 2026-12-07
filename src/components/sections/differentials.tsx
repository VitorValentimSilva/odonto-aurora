import { Container } from "@/components/container";
import { Glow } from "@/components/glow";
import { IconTile } from "@/components/icon-tile";
import { HoverCard } from "@/components/motion/hover-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cardVariants } from "@/components/ui/card";
import { getSite } from "@/lib/i18n";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export async function Differentials() {
  const site = await getSite();
  const { differentials } = site;

  return (
    <section
      id={site.sections.differentials}
      aria-labelledby={`${site.sections.differentials}-title`}
      className="relative bg-secondary/50 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          id={`${site.sections.differentials}-title`}
          {...differentials.heading}
        />

        <Stagger
          as="ul"
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {differentials.items.map((item, index) => {
            const Icon = getIcon(item.icon);
            const wide = item.size === "wide";
            const featured = index === 0;

            return (
              <StaggerItem
                as="li"
                key={item.title}
                className={cn(wide && "sm:col-span-2")}
              >
                <HoverCard
                  className={cn(
                    cardVariants({ variant: featured ? "primary" : "default" }),
                    "relative flex h-full flex-col gap-5 overflow-hidden p-6 sm:p-7",
                  )}
                >
                  {featured && (
                    <div
                      aria-hidden="true"
                      className="absolute -top-20 -right-20 size-64 rounded-full border-24 border-primary-foreground/10 sm:-top-24 sm:-right-12"
                    />
                  )}

                  {!featured && wide && (
                    <Glow className="-top-16 -right-16 size-56" />
                  )}

                  <IconTile
                    tone={featured ? "inverted" : "accent"}
                    className="relative"
                  >
                    <Icon className="size-6" aria-hidden="true" />
                  </IconTile>

                  <div className="relative">
                    <h3
                      className={cn("font-bold", wide ? "text-2xl" : "text-xl")}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={cn(
                        "mt-2 max-w-md",
                        featured
                          ? "text-primary-foreground/85"
                          : "text-muted-foreground",
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </HoverCard>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
