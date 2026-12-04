import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "@/config/types";
import { cn } from "@/lib/utils";

/** List of questions as separate cards; one open at a time. */
export function FaqAccordion({
  items,
  className,
}: {
  items: FaqItem[];
  className?: string;
}) {
  return (
    <Accordion
      type="single"
      collapsible
      className={cn("flex flex-col gap-3", className)}
    >
      {items.map((item, i) => (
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
  );
}
