import type { Metadata } from "next";
import { Poppins, Inria_Serif, Quicksand } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/components/pratha/AuthContext";
import { LanguageProvider } from "@/components/pratha/LanguageContext";
import { AppHeader } from "@/components/pratha/AppHeader";
import { AppFooter } from "@/components/pratha/AppFooter";
import { BottomNav } from "@/components/pratha/BottomNav";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inriaSerif = Inria_Serif({
  variable: "--font-inria",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Pratha — Sacred Online Puja, Bhet, Panchang & Dharmik Gyan",
  description:
    "Book authentic Vedic pujas online, offer Bhet & Chadhawa, explore daily Panchang & Rashifal, and read Dharmik Gyan on Pratha (Sattva).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inriaSerif.variable} ${quicksand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[var(--font-quicksand)] bg-[#fffaf2] text-[#1a2b3c] selection:bg-[#fce4ec] selection:text-[#c20863]">
        <LanguageProvider>
          <AuthProvider>
            <AppHeader />
            <main className="flex-1 pb-20 md:pb-0">{children}</main>
            <AppFooter />
            <BottomNav />
          </AuthProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
