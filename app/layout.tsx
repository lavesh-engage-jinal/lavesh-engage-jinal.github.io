import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Great_Vibes, Jost } from "next/font/google";
import "./globals.css";

const display = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-display",
});
const script = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-script" });
const sans = Jost({ weight: ["300", "400", "500"], subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Lavesh & Jinal · Engagement",
  description:
    "Together with our families, we invite you to the engagement of Lavesh and Jinal on Monday, 18 January 2027, 11 AM – 3 PM at Tirupati Banquet Hall, Bhayandar West. #JINGOTHISLAV",
};

export const viewport: Viewport = {
  themeColor: "#3a0b1b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${script.variable} ${sans.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Lets scroll reveals hide content only when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
