// Loads extracted original-site HTML fragments (src/data/html/**) as raw strings.
// Uses import.meta.glob so content is bundled at build time — a runtime
// readFileSync would break inside Astro's prerender chunks (dist/.prerender).
const modules = import.meta.glob("./html/**/*.html", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export function loadHtml(file: string): string {
  const key = `./html/${file}`;
  const html = modules[key];
  if (typeof html !== "string") throw new Error(`missing html fragment: ${file}`);
  return html;
}
