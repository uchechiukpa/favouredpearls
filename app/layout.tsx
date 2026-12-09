import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Jost } from 'next/font/google';
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "favoured pearls school",
  description: "favoured pearls school",
  icons: '../public/logo.png', 
  other: {
    "facebook-domain-verification": "71lkrsfijtu0j6yqrb4u3qcozsxtiw",
  },
};


const jost = Jost({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-jost',
})
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jost.variable}>{children}</body>
    </html>
  );
}
