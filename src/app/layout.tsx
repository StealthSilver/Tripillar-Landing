import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

/** What every page shares. Each page adds its own with pageMetadata. */
export const metadata: Metadata = {
  metadataBase: new URL("https://tripillar.org"),
  title: { default: "Tripillar", template: "%s | Tripillar" },
  applicationName: "Tripillar",
};

/** Matches the cream at the top of every page, for the bar around the page on phones. */
export const viewport: Viewport = { themeColor: "#fff6ee", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={figtree.variable}>
      <body>
        <Loader />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
