import { ArrowUp } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { Container } from "@/components/container";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { getSite } from "@/lib/i18n";
import { getIcon } from "@/lib/icons";
import { buildTelUrl } from "@/lib/links";
import { homeHref, privacyPath } from "@/lib/paths";
import { cn } from "@/lib/utils";

export async function SiteFooter({ year }: { year: number }) {
  const site = await getSite();
  const {
    brand,
    footer,
    nav,
    contact,
    address,
    social,
    responsible,
    author,
    ui,
  } = site;

  return (
    <footer className="border-t bg-footer text-footer-foreground/80">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo
            name={brand.name}
            logo={brand.logo}
            className="text-footer-foreground [&_.text-primary]:text-footer-accent"
          />

          <p className="mt-4 max-w-xs text-sm">{footer.about}</p>

          <p className="mt-4 text-sm">
            <span className="font-semibold text-footer-foreground">
              {responsible.role}:
            </span>{" "}
            {responsible.name} —{" "}
            <span className="whitespace-nowrap">{responsible.registry}</span>
          </p>
        </div>

        <nav aria-label={footer.linksTitle}>
          <FooterHeading>{footer.linksTitle}</FooterHeading>

          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <FooterLink href={homeHref(site, item.href)}>
                  {item.label}
                </FooterLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <FooterHeading>{footer.contactTitle}</FooterHeading>

          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <FooterLink href={buildTelUrl(contact.phone)}>
                {contact.whatsappDisplay}
              </FooterLink>
            </li>

            <li>
              <FooterLink
                href={`mailto:${contact.email}`}
                className="break-all"
              >
                {contact.email}
              </FooterLink>
            </li>

            <li>{address.full}</li>
          </ul>
        </div>

        <div>
          <FooterHeading>{footer.socialTitle}</FooterHeading>

          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {social.map((s) => {
              const Icon = getIcon(s.icon);

              return (
                <li key={s.href}>
                  <FooterLink
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2"
                  >
                    <Icon className="size-4" aria-hidden="true" />

                    {s.label}

                    <span className="sr-only">
                      {s.handle} {ui.externalLinkHint}
                    </span>
                  </FooterLink>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>

      <div className="border-t border-footer-foreground/10">
        <Container className="flex flex-col gap-4 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <p>
              © {year} {brand.name}. {footer.rights} {footer.disclaimer}
            </p>

            <p>
              <Link
                prefetch={false}
                data-testid="privacy-link"
                href={privacyPath(site)}
                className="font-semibold text-footer-foreground underline-offset-4 hover:underline"
              >
                {site.privacy.linkLabel}
              </Link>
            </p>

            <p>
              {footer.portfolioPrefix}{" "}
              <a
                href={author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-footer-foreground underline-offset-4 hover:underline"
              >
                <GitHubIcon className="size-3.5" />

                {author.name}

                <span className="sr-only">{ui.externalLinkHint}</span>
              </a>
            </p>
          </div>

          <Button
            asChild
            variant="ghost"
            size="sm"
            className="self-start rounded-full border border-footer-foreground/20 text-xs hover:bg-footer-foreground/10 hover:text-footer-foreground has-[>svg]:px-3 sm:self-auto dark:hover:bg-footer-foreground/10"
          >
            <a href={homeHref(site, `#${site.sections.home}`)}>
              <ArrowUp className="size-3.5" aria-hidden="true" />

              {footer.backToTop}
            </a>
          </Button>
        </Container>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="font-heading text-sm font-semibold tracking-wide text-footer-foreground uppercase">
      {children}
    </h2>
  );
}

function FooterLink({ className, ...props }: ComponentProps<"a">) {
  return (
    <a
      className={cn("hover:text-footer-foreground hover:underline", className)}
      {...props}
    />
  );
}
