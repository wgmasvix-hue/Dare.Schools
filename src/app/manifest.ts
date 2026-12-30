import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "DARE Schools — Learn, Play, Discover",
    short_name: "DARE Schools",
    description: "A Zimbabwe-focused learning companion for school books, curriculum discovery and guided study.",
    lang: "en-ZW",
    dir: "ltr",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "any",
    background_color: "#fbf8ef",
    theme_color: "#173b35",
    categories: ["education", "books", "reference"],
    icons: [
      { src: "/icons/dare-192.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/dare-512.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any" },
      { src: "/icons/dare-512.svg", sizes: "512x512", type: "image/svg+xml", purpose: "maskable" }
    ],
    shortcuts: [
      { name: "School bookshelf", short_name: "Bookshelf", url: "/library", icons: [{ src: "/icons/dare-192.svg", sizes: "192x192", type: "image/svg+xml" }] },
      { name: "Meet Bernice", short_name: "Bernice", url: "https://bernice.dare.co.zw", icons: [{ src: "/icons/dare-192.svg", sizes: "192x192", type: "image/svg+xml" }] }
    ]
  };
}
