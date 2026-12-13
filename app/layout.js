import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/inter";
import "./globals.css";
import { biz, SITE_URL, BASE_PATH } from "../lib/config";

const title = "KGN Enterprises – LED LCD TV Repair & Service Center in Kharadi, Pune";
const description =
  "KGN Enterprises: LED & LCD TV repair, TV selling, old TV spare parts and home site visits in Chandan Nagar, Kharadi Road, Pune 411014. Call or WhatsApp 9764521694.";

export const metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title,
  description,
  keywords: ["KGN Enterprises", "KGN Enterprises Pune", "LED TV repair Pune", "LCD TV repair Pune", "TV service center Kharadi", "TV repair Chandan Nagar", "TV repair near me", "old TV spare parts Pune"],
  alternates: { canonical: "/" },
  openGraph: { title, description, url: SITE_URL, siteName: biz.name, locale: "en_IN", type: "website" },
  robots: { index: true, follow: true },
  icons: { icon: BASE_PATH + "/icon.svg" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ElectronicsStore"],
  name: biz.name,
  description,
  url: SITE_URL,
  telephone: ["+91" + biz.phone1],
  email: biz.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Near Mulani Auto Garage, Opposite Jadhav childran hospital, Kharadi Road, Chandan Nagar",
    addressLocality: "Pune", addressRegion: "Maharashtra", postalCode: "411014", addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: biz.lat, longitude: biz.lng },
  hasMap: biz.mapsUrl,
  areaServed: ["Kharadi", "Chandan Nagar", "Wagholi", "Viman Nagar", "Pune"],
  makesOffer: ["LED TV repair", "LCD TV repair", "TV sales", "TV spare parts", "Home visit TV repair"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
