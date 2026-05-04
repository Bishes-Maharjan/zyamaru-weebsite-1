import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FRAME | Cinematic Filmmaking",
  description: "Master Cinematography & Videography. Premium cinematic filmmaking company.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} scroll-smooth`}>
      <body className={`font-sans bg-[#0A0A0A] text-[#EDEDED] antialiased min-h-screen cursor-none selection:bg-[#C9A84C]/30`}>
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
