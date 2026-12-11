import { MetadataRoute } from "next";
import { LOCALES, isEnglishOnly, localePath } from "./_i18n/config";
import { languageLinks } from "./_i18n/meta";

const BASE_URL = "https://www.tea-presso.com";

const PAGES: { path: string; changeFrequency: "weekly" | "monthly" | "yearly"; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1 },
  { path: "/menu", changeFrequency: "weekly", priority: 0.9 },
  { path: "/locations", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.7 },
  { path: "/franchising", changeFrequency: "monthly", priority: 0.6 },
  { path: "/click-collect", changeFrequency: "monthly", priority: 0.5 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
];

/** Every page, in every language it is written in, each with links to its other languages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const url = (path: string) => `${BASE_URL}${path === "/" ? "" : path}`;

  return PAGES.flatMap((page) => {
    const path = page.path || "/";
    const base = { lastModified, changeFrequency: page.changeFrequency, priority: page.priority };
    if (isEnglishOnly(path)) return [{ url: url(path), ...base }];

    const links = Object.fromEntries(Object.entries(languageLinks(path)).map(([tag, address]) => [tag, url(address)]));
    const alternates = { languages: links } as MetadataRoute.Sitemap[number]["alternates"];
    return [path, ...LOCALES.map((lang) => localePath(lang, path))].map((address) => ({ url: url(address), ...base, alternates }));
  });
}
