import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { NoticeTicker } from "@/components/NoticeTicker";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "B.Voc in Hospitality & Tourism Management — RGSC, BHU",
    template: "%s | B.Voc HTM · RGSC, BHU",
  },
  description:
    "Academic portal for the B.Voc in Hospitality and Tourism Management program at Rajiv Gandhi South Campus (RGSC), Banaras Hindu University (BHU).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${newsreader.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-paper text-ink antialiased">
        <Navbar />
        <NoticeTicker />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
