import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SessionProvider } from "next-auth/react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Obakeng Diphala | Project Portfolio",
    template: "%s | Project Portfolio",
  },
  description:
    "A portfolio of full-stack web development and software projects.",
  metadataBase:
    new URL('https://wdd430-portfolio-fish3dtq0-website-upgrades.vercel.app'),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
      <SessionProvider>  
        <Header />
        {/* Page components wrapped here so they abosrb empty space */}
          <main className="flex-grow">{children}</main>
          <Footer />
       </SessionProvider>    
      </body>
    </html>
  );
}
