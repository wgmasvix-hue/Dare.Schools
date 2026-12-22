import type { Metadata, Viewport } from "next";
import PwaRegister from "./components/pwa-register";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "DARE Schools | Every learner deserves a world of knowledge",
    template: "%s | DARE Schools",
  },
  description: "A Zimbabwe-focused learning companion for primary and secondary schools. Discover books, curriculum resources and guided learning.",
  applicationName: "DARE Schools",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "DARE Schools",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: "/icons/dare-192.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icons/dare-192.svg", type: "image/svg+xml" }],
  },
  metadataBase: new URL("https://schools.dare.co.zw"),
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#173b63",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-ZW"><body>{children}<PwaRegister /></body></html>;
}
