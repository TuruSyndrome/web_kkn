import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";
import "./globals.css";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta-sans",
});

export const metadata: Metadata = {
  title: {
    default: "KKN Desa Walahar 2026 - Mengabdi dengan Sinergi",
    template: "%s | KKN Desa Walahar 2026"
  },
  description: "Website resmi program Kuliah Kerja Nyata (KKN) mahasiswa Universitas Buana Perjuangan Karawang di Desa Walahar. Temukan program kerja, profil tim, galeri, dan artikel terbaru kami.",
  keywords: ["KKN Walahar", "KKN UBP Karawang", "Desa Walahar", "Bendungan Walahar", "Klari Karawang", "Kuliah Kerja Nyata"],
  icons: {
    icon: "/images/logo-kkn.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={jakartaSans.variable}>
      <body style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flex: "1 0 auto", paddingTop: "70px" }}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
