import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  title: "WebNova | Premium Web Design Agency in Kuala Lumpur",
  description: "WebNova bantu bisnes anda nampak premium, tingkatkan kepercayaan, dan jana lebih banyak sales dengan reka bentuk website bertaraf antarabangsa.",
  openGraph: {
    title: "WebNova | Award-Winning Web Design Agency",
    description: "Kami Bina Website Yang Buat Customer Beli. Premium, Modern & High-Converting.",
    type: "website",
    locale: "ms_MY",
    url: "https://webnova.com.my",
    siteName: "WebNova",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ms" className="dark">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
