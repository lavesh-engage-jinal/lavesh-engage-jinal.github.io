import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Great_Vibes } from "next/font/google";
import "./globals.css";

const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const serif = Cormorant_Garamond({
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
});
const caps = Cinzel({ weight: ["500", "600"], subsets: ["latin"], variable: "--font-caps" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Lavesh & Jinal · Engagement",
  description:
    "Together with our families, we invite you to the engagement of Lavesh and Jinal on Monday, 18 January 2027, 11 AM – 3 PM at Tirupati Banquet Hall, Bhayandar West. #JINGOTHISLAV",
};

export const viewport: Viewport = {
  themeColor: "#3d0b19",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${script.variable} ${serif.variable} ${caps.variable}`}>
      <body>{children}</body>
    </html>
  );
}
