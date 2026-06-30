import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://deanooooooooo.github.io/kody-floors-llc"),
  title: "Kody Floors LLC | Epoxy Flooring in Fulshear TX",
  description:
    "Epoxy flooring enquiries in Fulshear, TX for garage floors, shop floors, concrete preparation, flake systems and protective coatings.",
  robots: "index, follow",
  openGraph: {
    type: "website",
    title: "Kody Floors LLC | Epoxy Flooring in Fulshear TX",
    description:
      "Garage, shop and concrete coating enquiries around Fulshear, with a clear route to contact Kody Floors.",
    url: "https://deanooooooooo.github.io/kody-floors-llc/",
    images: ["/assets/kody-hero-epoxy.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kody Floors LLC | Epoxy Flooring in Fulshear TX",
    description:
      "Epoxy flooring enquiries for garages, shops and concrete coating projects around Fulshear, TX.",
    images: ["/assets/kody-hero-epoxy.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
