import type { Metadata } from "next";
import { Poppins, Inria_Serif, Quicksand } from "next/font/google";
import "./globals.css";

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
  title: "Utsav: Trusted Online Puja App & Prasad Delivery Across India",
  description:
    "Book Hindu pujas online with Utsav - verified pandits at India's holiest temples, prasad home-delivery, and puja darshan videos. Join 10 Lakh+ devotees.",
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
      <body className="min-h-full flex flex-col font-[var(--font-poppins)] bg-[#fffaf5] text-[#1f1a17]">
        {children}
      </body>
    </html>
  );
}
