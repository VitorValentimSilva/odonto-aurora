import { Container } from "@/components/container";
import { WhatsAppIcon } from "@/components/icons/brand-icons";
import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, cardVariants } from "@/components/ui/card";
import type { FaqContent } from "@/config/types";
import { getSite } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export async function Faq() {
  const site = await getSite();
  const { faq } = site;

  return (
    <section
      id={site.sections.faq}
      aria-labelledby={`${site.sections.faq}-title`}
      className="py-20 sm:py-24"
    >
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            id={`${site.sections.faq}-title`}
            align="left"
            {...faq.heading}
          />

          <Reveal
            delay={0.1}
            className={cn(cardVariants(), "mt-8 hidden p-6 lg:block")}
          >
            <ContactPrompt faq={faq} />
          </Reveal>
        </div>

        <Reveal>
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {faq.items.map((item, i) => (
              <AccordionItem
                key={item.question}
                value={`faq-${i}`}
                className="rounded-2xl border bg-card px-5 shadow-soft last:border-b data-[state=open]:border-primary/25"
              >
                <AccordionTrigger className="py-5 text-base font-semibold hover:no-underline">
                  {item.question}
                </AccordionTrigger>

                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          {/* * Same prompt below the questions on mobile/tablet. */}
          <Card className="mt-8 p-6 text-center lg:hidden">
            <ContactPrompt faq={faq} buttonClassName="w-full sm:w-auto" />
          </Card>
        </Reveal>
      </Container>
    </section>
  );
}

/** "Still have questions?" text plus the WhatsApp button. */
function ContactPrompt({
  faq,
  buttonClassName,
}: {
  faq: FaqContent;
  buttonClassName?: string;
}) {
  return (
    <>
      <p className="font-heading text-lg font-bold">{faq.contactPrompt}</p>

      <Button asChild size="xl" className={cn("mt-4", buttonClassName)}>
        <a href={faq.contactCta.href}>
          <WhatsAppIcon />

          {faq.contactCta.label}
        </a>
      </Button>
    </>
  );
}
