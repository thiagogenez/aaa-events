import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

// Every crawler is welcome, search engines and AI assistants alike: the more places that can
// answer "when is the next AAA night?", the better. Staging stays out of indexes through its
// X-Robots-Tag: noindex header, not through this file.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
