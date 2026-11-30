import type { Metadata } from "next";
import { Geist } from "next/font/google";

import { Footer, NavigationBar } from "@/components/layout";
import { siteConfig } from "@/config/site";

import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const title = `${siteConfig.owner} | ${siteConfig.name}`;
const description = `${siteConfig.owner}, AI-assisted application developer for business systems and workflows. Explore projects, skills, and contact information.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.origin),
  title: { default: title, template: "%s | SoftWorks" },
  description,
  openGraph: { title, description, siteName: siteConfig.name, locale: "en_PH", type: "website" },
  twitter: { card: "summary", title, description },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="site-background flex min-h-full flex-col">
        <NavigationBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
