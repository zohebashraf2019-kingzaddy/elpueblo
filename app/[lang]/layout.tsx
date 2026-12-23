import "@fontsource-variable/playfair-display/index.css";
import "@fontsource-variable/dm-sans/index.css";
import "../globals.css";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import type { ReactNode } from "react";
import { Footer, MobileBar } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { weekly } from "@/data/hours";
import { site, siteUrl } from "@/data/site";
import { getDict, isLang, langs } from "@/lib/i18n";

export const metadata: Metadata = { metadataBase: new URL(siteUrl), icons: { icon: "/icon.png", apple: "/apple-icon.png" } };
export const viewport: Viewport = { themeColor: "#14683D" };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLang(raw) ? raw : "en";
  const d = getDict(lang);
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const ld = {
    "@context": "https://schema.org", "@type": "Bakery", "@id": `${siteUrl}/#bakery`, name: site.name, alternateName: "El Pueblo Panadería",
    url: `${siteUrl}/${lang}`, telephone: site.tel, image: `${siteUrl}/images/og.jpg`, logo: `${siteUrl}/images/logo.webp`, servesCuisine: "Mexican",
    address: { "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city, addressRegion: site.state, postalCode: site.zip, addressCountry: "US" },
    openingHoursSpecification: weekly.flatMap((h, i) => (h ? [{ "@type": "OpeningHoursSpecification", dayOfWeek: days[i], opens: h.open, closes: h.close }] : [])),
    hasMenu: `${siteUrl}/${lang}/menu`, sameAs: [site.links.instagram, site.links.facebook, site.links.yelp],
  };
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-50 rounded bg-cream px-4 py-3 font-bold focus:not-sr-only focus:fixed focus:left-3 focus:top-3">{d.skip}</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
        <Motion>
          <Header lang={lang} n={d.nav} />
          <main id="main">{children}</main>
        </Motion>
        <Footer lang={lang} />
        <MobileBar lang={lang} />
        {ga && /^G-[A-Z0-9]+$/.test(ga) && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
