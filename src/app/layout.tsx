import type { Metadata } from "next";
import "@/styles/globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import TransformSection from "@/sections/TransformSection";
import TrustedBySection from "@/sections/TrustedBySection";
import SeoPartnerSection from "@/sections/SeoPartnerSection";
import BusinessTrustSection from "@/sections/BusinessTrustSection";
import ServicesSection from "@/sections/ServicesSection";
import { Inter } from "next/font/google";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: "400",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "CodeCrest Labs",
  description: "Engineering Digital Excellence",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} font-sans antialiased bg-slate-950 text-slate-100`}
      >
        <Navbar />
        {children}
        <TransformSection/>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16"></div>
        <TrustedBySection/>
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-16"></div>
        <SeoPartnerSection/>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[500px] h-[100px] bg-blue-600/20 blur-[140px] rounded-full z-10"></div>
        <BusinessTrustSection/>
        <ServicesSection/>
      </body>
    </html>
  );
}