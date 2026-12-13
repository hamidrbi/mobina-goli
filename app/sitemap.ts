import { slugs } from "../lib/routes";
export const dynamic = "force-static";
const base = "https://hamidrbi.github.io/mobina-goli/";
export default function sitemap() {
  return [
    { url: base },
    ...slugs().map((parts) => ({ url: base + parts.join("/") + "/" })),
  ];
}
