import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_Sinhala, Noto_Sans_Tamil } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const sinhala = Noto_Sans_Sinhala({
  subsets: ["sinhala"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sinhala",
  display: "swap",
});

const tamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-tamil",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ZoGo Realtor — Find. Buy. Live.",
    template: "%s · ZoGo Realtor",
  },
  description:
    "ZoGo Realtor is Sri Lanka's verified property marketplace. Buy or rent houses, apartments, land, villas and commercial spaces — every listing reviewed before it goes live.",
  keywords: [
    "Sri Lanka real estate",
    "houses for sale Sri Lanka",
    "apartments for rent Colombo",
    "land for sale",
    "property marketplace",
    "ZoGo Realtor",
  ],
  openGraph: {
    title: "ZoGo Realtor — Find. Buy. Live.",
    description:
      "Sri Lanka's verified property marketplace for buyers, sellers and agents.",
    type: "website",
    locale: "en_LK",
    images: [{ url: "/brand/zogo-logo.png", width: 640, height: 360, alt: "ZoGo Realtor" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#00C6D4",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${sinhala.variable} ${tamil.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
