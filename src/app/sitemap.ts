import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/ecosystem", "/projects/hotel-management"].map((path) => ({
    url: new URL(path, siteConfig.origin).href,
  }));
}
