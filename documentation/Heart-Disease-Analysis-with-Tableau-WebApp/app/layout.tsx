import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Mono, Bebas_Neue } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/NavBar";
import CustomCursor from "@/components/CustomCursor";

const cormorant = Cormorant_Garamond({
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-cormorant",
});

const dmMono = DM_Mono({
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: "Heart Disease Analysis | Smartbridge Research Project",
  description:
    "A cinematic, scroll-driven data investigation into cardiovascular disease risk factors — analyzed across 4,500 lives using Tableau, SQL, and machine learning.",
  keywords: [
    "heart disease", "data analysis", "Tableau", "Smartbridge", "cardiovascular",
    "data visualization", "health analytics"
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmMono.variable} ${bebas.variable}`}>
      <body suppressHydrationWarning>
        <CustomCursor />
        <NavBar />
        {children}
      </body>
    </html>
  );
}
