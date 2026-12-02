import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://rishabhsingh.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${PROFILE.name} — ${PROFILE.role} | MERN, Next.js & Microsoft Azure`,
    template: `%s | ${PROFILE.name}`,
  },
  description: PROFILE.summary,
  keywords: [
    "Rishabh Singh",
    "Senior Software Developer",
    "Full Stack Developer",
    "MERN Stack",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Microsoft Azure",
    "Azure Functions",
  ],
  authors: [{ name: PROFILE.name, url: PROFILE.github }],
  creator: PROFILE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
    siteName: `${PROFILE.name} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.role}`,
    description: PROFILE.summary,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: PROFILE.name,
    jobTitle: PROFILE.role,
    url: siteUrl,
    email: `mailto:${PROFILE.email}`,
    telephone: PROFILE.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bareilly",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    sameAs: [PROFILE.github, PROFILE.linkedin],
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Microsoft Azure",
      "PostgreSQL",
      "MongoDB",
      "System Design",
    ],
  };

  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="bg-slate-50 font-sans text-slate-900 antialiased transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
