import type { MetadataRoute } from "next";
import { site } from "@/content/copy";

// One page on purpose. /contact (dormant unless form mode) and /privacy are kept out of search.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url, changeFrequency: "monthly", priority: 1 }];
}
