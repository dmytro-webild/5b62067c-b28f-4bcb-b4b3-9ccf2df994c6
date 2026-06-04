import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Faith T Bakes | Handcrafted Delicious Treats',
  description: 'Discover delicious, handcrafted cakes, cookies, and pastries baked with love for every occasion. Order custom treats or explore our menu.',
  keywords: ["faith t bakes, bakery, custom cakes, cookies, pastries, desserts, handmade treats, wedding cakes, birthday cakes, event catering"],
  openGraph: {
    "title": "Faith T Bakes | Handcrafted Delicious Treats",
    "description": "Discover delicious, handcrafted cakes, cookies, and pastries baked with love for every occasion. Order custom treats or explore our menu.",
    "url": "https://www.faithtbakes.com",
    "siteName": "Faith T Bakes",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/cake-with-chocolate-topping-two-pine-cones-board-marble_114579-46474.jpg",
        "alt": "Elegant tiered wedding cake"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Faith T Bakes | Handcrafted Delicious Treats",
    "description": "Discover delicious, handcrafted cakes, cookies, and pastries baked with love for every occasion. Order custom treats or explore our menu.",
    "images": [
      "http://img.b2bpic.net/free-photo/cake-with-chocolate-topping-two-pine-cones-board-marble_114579-46474.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunitoSans.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
