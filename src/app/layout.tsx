import Preloader from "@/components/layout/Preloader";
import type { Metadata, Viewport } from "next";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import SecretSignature from "@/components/layout/SecretSignature";
import { SITE } from "@/content/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: SITE.title,
  description: SITE.description,
  icons: { icon: "/pixel/mark.svg" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    siteName: SITE.name,
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#090909", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/pixel/mesra-pixel.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
      </head>
      <body id="top">
        <Preloader />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <SecretSignature />
      </body>
    </html>
  );
}
