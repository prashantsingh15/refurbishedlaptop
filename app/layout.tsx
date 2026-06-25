import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-sans"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nmeadvance.example"),
  title: "Nme Advance Solution | Premium Laptops, Workstations & Certified Refurbished Tech",
  description:
    "Shop new and certified refurbished laptops, MacBooks, gaming rigs, workstations, desktops and accessories with warranty, fast delivery and expert support.",
  keywords: ["Nme Advance Solution", "refurbished laptops", "gaming laptops", "MacBook", "workstations", "laptop ecommerce"],
  openGraph: {
    title: "Nme Advance Solution",
    description: "Premium ecommerce experience for new and certified refurbished technology.",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Nme Advance Solution",
    description: "Premium laptops, workstations and certified refurbished tech."
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-touch-icon.svg"
  },
  robots: "index, follow"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={geist.className}>{children}</body>
    </html>
  );
}
