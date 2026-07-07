import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fontSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pallav Jaiswal — Business Analyst / AI Automation",
  description:
    "Portfolio of AI-powered analytical tools for e-commerce sellers: business reporting, sales intelligence, and catalog quality auditing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontSans.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
