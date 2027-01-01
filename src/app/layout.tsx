import type { Metadata } from "next";
import { Figtree } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Loader } from "@/components/Loader";
import { Navbar } from "@/components/Navbar";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

const title = "Tripillar | Technical training and campus placement";
const description =
  "Tripillar trains students and teams in the technologies companies hire for, and runs campus placement drives with 20 colleges across 4 states.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tripillar.org"),
  title: { default: title, template: "%s | Tripillar" },
  description,
  openGraph: { title, description, url: "/", siteName: "Tripillar", locale: "en_IN", type: "website" },
};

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
