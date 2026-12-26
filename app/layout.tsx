import type { Metadata } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar/navbar";
import Footer from "@/components/Footer/Footer";

const head = Bricolage_Grotesque({ subsets: ["latin"], variable: "--head" });
const body = Manrope({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PEAK",
  description: "Peak Next.js, TypeScript, Vanilla CSS, and Three.js website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${head.variable} ${body.className}`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}