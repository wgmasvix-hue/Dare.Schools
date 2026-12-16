import type { MetadataRoute } from "next";
export default function manifest(): MetadataRoute.Manifest {
  return { name: "DARE Schools", short_name: "DARE Schools", description: "Learning resources for Zimbabwean schools", start_url: "/", display: "standalone", background_color: "#f6f7f2", theme_color: "#102b27", icons: [] };
}
