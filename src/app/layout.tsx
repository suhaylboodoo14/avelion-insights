import type { Metadata } from "next";
import { Syne, DM_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  weight: ["300", "400", "500"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Avelion Insights | Automated AI Dashboards",
  description: "Upload a spreadsheet. Get a live AI dashboard in 10 minutes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${syne.variable} ${dmMono.variable} dark antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden relative">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        {children}
      </body>
    </html>
  );
}
