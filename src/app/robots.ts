import type { MetadataRoute } from "next";

// AI-training and dataset crawlers. Search engines stay allowed.
const aiCrawlers = [
  "GPTBot",
  "ClaudeBot",
  "anthropic-ai",
  "CCBot",
  "Google-Extended",
  "Applebot-Extended",
  "Bytespider",
  "meta-externalagent",
  "PerplexityBot",
  "Amazonbot",
  "cohere-ai",
  "Diffbot",
  "omgili",
  "ImagesiftBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: aiCrawlers, disallow: "/" },
      { userAgent: "*", allow: "/" },
    ],
  };
}
