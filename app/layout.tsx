import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "YunutyConnect - Future-Ready ERP Solution",
  description: "The Future of Supply Chain Digital Transformation. Refining an organization's comprehensive strategy for its entire supply chain and operational processes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${poppins.variable} antialiased bg-primary text-white min-h-screen`}>
        <Header />
        {children}
      </body>
    </html>
  );
}
