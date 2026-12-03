import { cacheLife } from "next/cache";

// * Current year for the footer (cached for a day so the pages can stay static).
export async function currentYear() {
  "use cache";

  cacheLife("days");

  return new Date().getFullYear();
}
