import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Kumar Shubham — Data Analyst & Full-Stack Developer",
  description:
    "Portfolio of Kumar Shubham — aspiring data analyst and full-stack developer building systems with real architectural depth.",
  keywords: [
    "Kumar Shubham",
    "Data Analyst",
    "Full-Stack Developer",
    "Portfolio",
    "Next.js",
  ],
  authors: [{ name: "Kumar Shubham" }],
  openGraph: {
    title: "Kumar Shubham — Data Analyst & Full-Stack Developer",
    description:
      "Portfolio of Kumar Shubham — aspiring data analyst and full-stack developer.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
