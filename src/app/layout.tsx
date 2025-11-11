import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { defaultSEO } from "@/lib/seo-config";

// ✅ Google Fonts setup
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

// ✅ Metadata with metadataBase to remove OpenGraph warning
export const metadata: Metadata = {
  metadataBase: new URL("https://yourdomain.com"), // ← replace with your actual site URL
  title: {
    default: defaultSEO.title,
    template: `%s | ${defaultSEO.title}`,
  },
  description: defaultSEO.description,
  openGraph: {
    ...defaultSEO.openGraph,
    url: "https://yourdomain.com",
    siteName: defaultSEO.title,
  },
  twitter: {
    ...defaultSEO.twitter,
  },
};

// ✅ Root layout
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} scroll-smooth`}
    >
      <body className="bg-[#fdfbf8] text-gray-800 antialiased selection:bg-emerald-100 selection:text-emerald-800">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
