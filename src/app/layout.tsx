import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import { AppProviders } from "@/providers/AppProviders";
import { SITE_URL, SITE_NAME, SEO_KEYWORDS } from "@/lib/seo";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | AI-Powered B2B Travel Platform India`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "India's smartest AI-powered B2B travel platform. White label travel portal, itinerary builder for travel agents, and travel agency CRM software.",
  keywords: SEO_KEYWORDS,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: { canonical: SITE_URL },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | AI Travel Business OS`,
    description:
      "Transform your travel agency with AI itineraries, CRM automation, and white-label branding. Trusted by 3,000+ agents.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} | AI Travel Business OS`,
    description: "Build, customize & sell AI travel packages.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('gogaga-theme');var p=JSON.parse(t||'{}');var th=p.state?.theme||'dark';document.documentElement.classList.add(th);document.documentElement.style.colorScheme=th}catch(e){document.documentElement.classList.add('dark');document.documentElement.style.colorScheme='dark'}})()`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${geist.variable} font-sans`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
