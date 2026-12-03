// * Fills a template such as "Rating: {rating}" with the given values;
// * unknown placeholders are left as they are.
export function fill(
  template: string,
  values: Record<string, string | number>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  );
}

// * Builds the WhatsApp message from the labels in the content files, skipping empty fields.
export function buildWhatsAppMessage(
  template: { intro: string; fields: Record<string, string> },
  values: Record<string, string | undefined>,
) {
  const lines = Object.entries(template.fields)
    .filter(([key]) => values[key])
    .map(([key, label]) => `*${label}:* ${values[key]}`);

  return [template.intro, "", ...lines].join("\n");
}
