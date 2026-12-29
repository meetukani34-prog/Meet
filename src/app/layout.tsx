import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono, Anton } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const anton = Anton({
  variable: "--font-anton",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://meet-ivory-psi.vercel.app"),
  title: SITE_CONFIG.siteTitle,
  description: SITE_CONFIG.siteDescription,
  keywords: [
    "Meet Ukani",
    "Data Science Portfolio",
    "AI Builder",
    "Machine Learning",
    "Full-Stack Developer",
    "Bengaluru",
    "Rathinam Institute of Technology",
    "SARVAM-X",
    "NEXUS",
  ],
  authors: [{ name: SITE_CONFIG.name, url: SITE_CONFIG.github }],
  openGraph: {
    title: SITE_CONFIG.siteTitle,
    description: SITE_CONFIG.siteDescription,
    type: "website",
    locale: "en_IN",
    siteName: "Meet Ukani",
    images: [
      {
        url: "/Meet.jpeg",
        alt: "Meet Ukani",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.siteTitle,
    description: SITE_CONFIG.siteDescription,
    images: ["/Meet.jpeg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_CONFIG.name,
  email: `mailto:${SITE_CONFIG.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Rathinam Institute of Technology",
  },
  sameAs: [SITE_CONFIG.github, SITE_CONFIG.linkedin],
  jobTitle: "Data Science Undergraduate & AI/ML Full-Stack Builder",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${anton.variable}`}
    >
      <body className="min-h-screen bg-[#050505] text-[#F5EAD6] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#F97316] focus:px-4 focus:py-2 focus:font-mono focus:text-sm focus:font-semibold focus:text-[#050505]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
