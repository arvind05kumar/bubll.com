import type { Metadata, Viewport } from "next";
import {
  Inter,
  Manrope,
  Cormorant_Garamond,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/footer/Footer";
import { LogoEntryPreloader } from "@/components/layout/LogoEntryPreloader";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { SITE_CONFIG } from "@/lib/constants/site-data";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

// Editorial serif family (Silvex Editorial Serif counterpart on Google Fonts)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

// High-contrast display serif (Avenue style counterpart on Google Fonts)
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071527",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: `${SITE_CONFIG.name} | Smart Building Automation & Analytics`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Bubll Automation",
    "Smart Building Automation",
    "Building Management System",
    "Bubll Smart Matrix",
    "BSM",
    "Sentinll",
    "Bubll Command",
    "IBOS",
    "Energy Information System",
    "Fault Detection and Diagnostics",
    "IoT Building Integration",
    "Sustainable Building Operations",
    "Building Energy Management System UK",
    "Smart Office Automation",
    "BACnet LoRaWAN Building Sensors",
    "Carbon Reduction Software",
    "Net Zero Building Analytics",
    "Automated Meter Reading AMR",
    "Virtual Engineering Centre",
  ],
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    title: `${SITE_CONFIG.name} | Smart Building Automation & Analytics`,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/images/sustainability-architecture.jpg",
        width: 1600,
        height: 900,
        alt: "Bubll Automation Sustainable Smart Buildings",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Smart Building Automation`,
    description: SITE_CONFIG.description,
    images: ["/images/sustainability-architecture.jpg"],
  },
  alternates: {
    canonical: "/",
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalName,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/logos/Bubll_automation_logo.png`,
  sameAs: [SITE_CONFIG.linkedinUrl],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+44-1293-771397",
    contactType: "sales",
    email: SITE_CONFIG.contact.email,
    areaServed: "GB",
    availableLanguage: "English",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: `${SITE_CONFIG.contact.addressLine1}, ${SITE_CONFIG.contact.addressLine2}`,
    addressLocality: "Salfords",
    addressRegion: "Surrey",
    postalCode: SITE_CONFIG.contact.postcode,
    addressCountry: "GB",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${cormorant.variable} ${playfair.variable}`}
    >
      <body className="min-h-screen bg-white text-navy-900 antialiased selection:bg-electric selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        <SmoothScrollProvider>
          <LogoEntryPreloader />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
