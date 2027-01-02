import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { MotionRoot } from "@/components/Motion";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

/** Runs before the first paint. CSS leaves the loader out once this attribute is there, so it shows once per visit. */
const seen = `try{if(sessionStorage.seen)document.documentElement.dataset.seen="";sessionStorage.seen=1}catch{}`;

/**
 * Where the site is served. Share pictures are found through this address. On Vercel it is the project's own domain,
 * so they also work before tripillar.org points here.
 */
const { VERCEL_PROJECT_PRODUCTION_URL: host = "tripillar.org" } = process.env;

/** What every page shares. Each page adds its own with pageMetadata. */
export const metadata: Metadata = {
  metadataBase: new URL(`https://${host}`),
  title: { default: "Tripillar", template: "%s | Tripillar" },
  applicationName: "Tripillar",
};

/** Matches the cream at the top of every page, for the bar around the page on phones. */
export const viewport: Viewport = { themeColor: "#fff6ee", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={figtree.variable} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: seen }} />
        <Loader />
        <MotionRoot>
          <Navbar />
          {children}
          <Footer />
        </MotionRoot>
      </body>
    </html>
  );
}
