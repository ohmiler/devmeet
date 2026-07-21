import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "DevMeet | ศูนย์รวมงานสัมมนาและเวิร์คช็อปสำหรับนักพัฒนา",
  description:
    "ค้นหาและลงทะเบียนเข้าร่วมงานสัมมนา เวิร์คช็อป และงานพบปะด้านเทคโนโลยีซอฟต์แวร์ AI, Web Development, Cloud & DevOps ในประเทศไทย",
  keywords: ["DevMeet", "Developer Events", "Next.js", "React", "Tech Conference", "Thailand Tech"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
