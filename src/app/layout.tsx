import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { MotionProvider } from "@/components/MotionProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StoreOverlays } from "@/components/StoreOverlays";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MODÉRANE — Modern Essentials & Considered Wardrobe",
    template: "%s | MODÉRANE",
  },
  description:
    "Discover a considered collection of modern essentials designed to bring simplicity, comfort, and confidence to every moment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen flex flex-col bg-[#f3f1ec] text-[#1c1c1a] antialiased">
        <StoreProvider>
          <MotionProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <StoreOverlays />
          </MotionProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
