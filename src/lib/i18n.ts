import { notFound } from "next/navigation";
import { lang } from "next/root-params";

import { hasLocale, sites, type Locale } from "@/config/site";

// * Language of the current route (Server Components).
export async function getLocale(): Promise<Locale> {
  const value = await lang();

  if (!hasLocale(value)) notFound();

  return value;
}

// * Site content in the language of the current route (Server Components).
export async function getSite() {
  return sites[await getLocale()];
}
