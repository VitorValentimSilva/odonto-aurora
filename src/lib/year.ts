import { cacheLife } from "next/cache";

// * Current year for the footer (cached for one day; keeps pages static).
export async function currentYear() {
  "use cache";

  cacheLife("days");

  return new Date().getFullYear();
}
