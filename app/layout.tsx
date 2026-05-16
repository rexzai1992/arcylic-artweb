import type { Metadata } from "next";
import { Nunito, Pacifico } from "next/font/google";
import "./globals.css";

const headingFont = Pacifico({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: "400",
});

const bodyFont = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Artful Mirrors | Colorful Custom Acrylic Art Gifts",
  description:
    "Personalized handmade acrylic mirror art gifts for teachers, birthdays, weddings, anniversaries, family, and corporate occasions.",
  metadataBase: new URL("https://artfulmirrors.example"),
  keywords: [
    "acrylic mirror art",
    "custom gift board",
    "handmade gift",
    "teacher gift",
    "personalized mirror",
    "Artful Mirrors",
  ],
  openGraph: {
    title: "Artful Mirrors",
    description: "Colorful Custom Acrylic Art Gifts",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable} antialiased`}>
      <body className="min-h-screen font-body text-[#1F2A44]">{children}</body>
    </html>
  );
}
