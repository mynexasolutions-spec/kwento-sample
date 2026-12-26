import type { Metadata } from "next";
import "./softlife.css";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import SmoothScroll from "@/components/SmoothScroll";
import CartDrawer from "@/components/CartDrawer";

const SITE_URL = "https://kwentoaligarh.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Kwento Aligarh — Digital Marketing & Video Production Agency in Aligarh",
    template: "%s | Kwento Aligarh Marketing Agency",
  },
  description:
    "Best digital marketing, Reels video production, ad films, UGC content & Local SEO agency in Civil Lines, Aligarh (UP 202001). 300+ projects & 25M+ views for Aligarh brands, lock hardware exporters, cafes, clinics & institutions.",
  keywords: [
    "Digital Marketing Agency in Aligarh",
    "Marketing Agency in Aligarh",
    "Video Production Agency Aligarh",
    "SEO Agency in Aligarh",
    "Social Media Marketing Aligarh",
    "Reels Video Production Aligarh",
    "Performance Marketing Agency Aligarh",
    "Meta Ads & Google Ads Aligarh",
    "Branding Agency Civil Lines Aligarh",
    "UGC Content Creator Network Aligarh",
    "Best Advertising Agency in Aligarh UP",
    "Kwento Aligarh",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Kwento Aligarh",
    title:
      "Kwento Aligarh — Video Production & Digital Marketing Agency in Aligarh",
    description:
      "We craft scroll-stopping Reels, commercial ad films, UGC campaigns & #1 Aligarh Local SEO strategies for ambitious brands in Civil Lines, Ramghat Road & Tala Nagri.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kwento Aligarh — #1 Marketing & Video Production Agency in Aligarh",
    description:
      "Fast-paced Reels, Ad Films, UGC Content & Local SEO growth from Civil Lines, Aligarh.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
  },
};

const aligarhAgencyJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["ProfessionalService", "LocalBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: "Kwento Aligarh — Digital Marketing & Video Production Agency",
      url: SITE_URL,
      telephone: "+91-80036-40364",
      email: "hello@kwentoaligarh.in",
      priceRange: "₹₹",
      address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, Marris Road, Civil Lines",
        addressLocality: "Aligarh",
        addressRegion: "Uttar Pradesh",
        postalCode: "202001",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 27.8974,
        longitude: 78.088,
      },
      areaServed: [
        { "@type": "City", name: "Aligarh" },
        { "@type": "Place", name: "Civil Lines, Aligarh" },
        { "@type": "Place", name: "Ramghat Road, Aligarh" },
        { "@type": "Place", name: "Centre Point, Aligarh" },
        { "@type": "Place", name: "Tala Nagri Industrial Area, Aligarh" },
        { "@type": "Place", name: "Dodhpur, Aligarh" },
        { "@type": "State", name: "Uttar Pradesh" },
      ],
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "19:30",
        },
      ],
      knowsAbout: [
        "Digital Marketing in Aligarh",
        "Fast-Paced Reels Video Production",
        "Commercial Ad Films",
        "Product Video Production",
        "UGC Content Marketing",
        "Local SEO & Google Business Profile Ranking",
        "Meta Ads & Google Ads",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Which is the best digital marketing & video production agency in Aligarh?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Kwento Aligarh, located on Marris Road in Civil Lines, Aligarh, delivers full-stack digital marketing, fast-paced Reels, commercial ad films, UGC creator campaigns, and Aligarh Local SEO.",
          },
        },
        {
          "@type": "Question",
          name: "Do you shoot on-location across Aligarh — Civil Lines, Ramghat Road & Tala Nagri?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our in-house production crew shoots across Civil Lines, Centre Point, Ramghat Road cafes, AMU surroundings, and Tala Nagri manufacturing & lock hardware units.",
          },
        },
        {
          "@type": "Question",
          name: "How quickly can you rank an Aligarh business on Google Search & Maps?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Most local Aligarh clinics, showrooms, coaching institutes, and hardware brands see measurable Google Business Profile & local keyword traction within 4 to 8 weeks.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <head>
        <meta name="geo.region" content="IN-UP" />
        <meta name="geo.placename" content="Aligarh, Uttar Pradesh" />
        <meta name="geo.position" content="27.8974;78.0880" />
        <meta name="ICBM" content="27.8974, 78.0880" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(aligarhAgencyJsonLd),
          }}
        />
      </head>
      <body className="bg-cream text-oxblood antialiased selection:bg-pink-soft selection:text-oxblood">
        <CartProvider>
          <SmoothScroll>
            {children}
            <CartDrawer />
          </SmoothScroll>
        </CartProvider>
      </body>
    </html>
  );
}
