import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import LeftBar from "@/components/Leftbar"
import Navbar from "@/components/Navbar"
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "My App",
  description: "Dashboard layout",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col">
<div className="flex">
  <LeftBar />

  <div className="flex-1 bg-gray-100 min-h-screen">
    <Navbar />
    <main className="p-6">{children}</main>
  </div>
</div>

      </body>
    </html>
  );
}