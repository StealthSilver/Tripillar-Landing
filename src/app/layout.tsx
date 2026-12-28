import type { Metadata, Viewport } from "next";
import { Anek_Latin } from "next/font/google";
import "./globals.css";

const anek = Anek_Latin({
  variable: "--font-anek",
  subsets: ["latin"],
  axes: ["wdth"],
});

const title = "Tripillar | Technical training and campus placement";
const description =
  "Tripillar trains students and teams in the technologies companies hire for, and runs campus placement drives with 20 colleges across 4 states.";

export const metadata: Metadata = {
  metadataBase: new URL("https://tripillar.org"),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: "Tripillar", locale: "en_IN", type: "website" },
};

export const viewport: Viewport = { themeColor: "#a9c8dd" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={anek.variable}>
      <body>{children}</body>
    </html>
  );
}
