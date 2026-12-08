import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { LocalizationProvider } from "./context/LocalizationContext";
import { getLocalization } from "./utils/getLocalization";

// AYA Templates uses the Raleway font for both headings and body text
const raleway = Raleway({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
  weight: ["400", "600"],
});

const localeData = getLocalization();

export const metadata: Metadata = {
  metadataBase: new URL(localeData.siteUrl || "http://localhost:3000"),
  title: localeData.siteName,
  description: localeData.siteTagline,
  other: {
    "google-adsense-account": "ca-pub-1691864918222360",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`antialiased ${raleway.variable}`}>
        <LocalizationProvider>
          <Header />
          {children}
          <Footer />
        </LocalizationProvider>
      </body>
    </html>
  );
}
