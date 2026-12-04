import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

// * Colored square or circle that holds an icon (or initials).
// ! Compose extra classes with `cn(iconTileVariants(...), "...")` so tailwind-merge resolves conflicts.
const iconTileVariants = cva("grid shrink-0 place-items-center", {
  variants: {
    tone: {
      secondary: "bg-secondary text-primary",
      accent: "bg-accent text-accent-foreground",
      primary: "bg-primary text-primary-foreground",
      // * For tiles placed on a primary-colored card.
      inverted: "bg-primary-foreground/15 text-primary-foreground",
      whatsapp: "bg-whatsapp text-whatsapp-foreground",
    },
    size: {
      xs: "size-5",
      sm: "size-8",
      base: "size-10",
      md: "size-11",
      lg: "size-12",
      xl: "size-14",
    },
    shape: {
      square: "rounded-2xl",
      soft: "rounded-xl",
      round: "rounded-full",
    },
  },
  defaultVariants: {
    tone: "secondary",
    size: "lg",
    shape: "square",
  },
});

function IconTile({
  tone,
  size,
  shape,
  className,
  ...props
}: ComponentProps<"span"> & VariantProps<typeof iconTileVariants>) {
  return (
    <span
      className={cn(iconTileVariants({ tone, size, shape }), className)}
      {...props}
    />
  );
}

export { IconTile, iconTileVariants };
