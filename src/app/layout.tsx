import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { SITE_URL } from "@/lib/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Apollo | Open Foot and Lower Body Health Protocol",
    template: "%s | Apollo",
  },
  description:
    "Apollo is a free, open protocol for foot, ankle, knee and hip health. Read the whitepaper and the best practices for movement and footwear.",
  // "./" resolves to the current path, so each page is its own canonical.
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: "Apollo",
    images: [{ url: "/apollo.png", width: 1920, height: 1080, alt: "Apollo footprint logo" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      <Script 
      async 
      src="https://www.googletagmanager.com/gtag/js?id=G-MY5E9T95GM"
      ></Script>
      <Script id='google-analytics'>
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
        
          gtag('config', 'G-MY5E9T95GM');
          `}
      </Script>
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
