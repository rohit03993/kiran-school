import type { MetadataRoute } from "next";
import { getSite } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { site } = await getSite();
  const base = "https://saujiyansgroup.com";
  const pages = [
    "",
    "/schools",
    "/leadership",
    "/insights",
    "/careers",
    "/contact",
    "/privacy",
    "/disclaimer",
    "/network-effect",
    "/collaborations",
    ...site.schools.items.map((school) => `/schools/${school.slug}`),
    ...site.pages.items.map((page) => `/info/${page.slug}`),
    ...site.insights.items.map((item) => `/insights/${item.slug}`),
  ];
  return pages.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
