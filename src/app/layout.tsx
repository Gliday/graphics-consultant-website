import type { Metadata } from "next";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import "./yc.css";
import { Chrome } from "@/components/Chrome";
import { site } from "@/content/site";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.byline}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  openGraph: {
    title: `${site.name} — ${site.byline}`,
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: ["/og-image.png"],
    locale: "en_KE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.byline}`,
    description: site.description,
    images: ["/og-image.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  founder: { "@type": "Person", name: "Yuka Gliday" },
  description: site.description,
  email: site.email,
  telephone: site.phones[0].number,
  areaServed: "Kenya",
  url: site.url,
};

/* Runs before first paint: marks JS-capable browsers and the first visit of a session
   (the intro loader only plays once per session). */
const bootScript = `try{var d=document.documentElement;d.classList.add('js');if(!sessionStorage.getItem('yc'))d.classList.add('ycfirst')}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="bg-bone text-ink">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
        <Chrome />
        {children}
      </body>
    </html>
  );
}
