import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ThemeProvider from "@/components/providers/ThemeProvider";
import MouseSparkles from "@/components/ui/MouseSparkles";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "Modcrew - Stories Worth Reading",
  description: "Thoughtful content delivered with clarity and purpose. A minimalist blogging platform for stories that matter.",
  keywords: ["blog", "writing", "stories", "articles", "content"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans antialiased transition-colors">
        <ThemeProvider>
          <MouseSparkles />
          <Header />
          <main className="pt-16 md:pt-20 min-h-screen">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
