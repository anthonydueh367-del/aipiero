import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "AIPiero - AI Automation for Business Processes",
  description:
    "Automate your business processes with AI. Save time, reduce errors, and scale your operations with AIPiero's intelligent automation platform.",
  openGraph: {
    title: "AIPiero - AI Automation for Business Processes",
    description:
      "Automate your business processes with AI. Save time, reduce errors, and scale your operations.",
    url: "https://aipiero.com",
    siteName: "AIPiero",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIPiero - AI Automation for Business Processes",
    description:
      "Automate your business processes with AI. Save time, reduce errors, and scale your operations.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
