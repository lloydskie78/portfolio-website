import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata: Metadata = {
  title: "Lloyd Gene Alcantara | Software Developer Portfolio",
  description: "Accomplished Full Stack Web Developer with expertise in Vue.js, React.js, PHP, and Python. Experienced in creating scalable web applications and AI-powered solutions.",
  keywords: "software developer, full stack developer, Vue.js, React.js, PHP, Python, web development, Lloyd Alcantara",
  authors: [{ name: "Lloyd Gene Alcantara" }],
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
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
