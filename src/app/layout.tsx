import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { profile } from "@/data/portfolio";
import Tracker from "./analytics/_tracker/Tracker";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role}`,
  description: "Full-stack software engineer in Davao City, Philippines. Explore Lloyd’s work in payroll, accounting and automation with Laravel, Python, React and TypeScript.",
  authors: [{ name: profile.name }],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-paper text-ink transition-colors duration-300`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Tracker />
        </ThemeProvider>
      </body>
    </html>
  );
}
