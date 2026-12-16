import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DARE Schools | Every learner deserves a world of knowledge",
  description: "A Zimbabwe-focused digital learning library for primary and secondary schools. Discover books, notes, revision resources and guided learning.",
  applicationName: "DARE Schools",
  manifest: "/manifest.webmanifest",
  themeColor: "#102b27",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
