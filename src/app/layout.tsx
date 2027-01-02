import type { Metadata } from "next";
import { Lexend, Lilita_One } from "next/font/google";
import "./globals.css";

const lexend = Lexend({ variable: "--font-lexend", subsets: ["latin"] });
const lilita = Lilita_One({ variable: "--font-lilita", weight: "400", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "PlacementQuest",
  description: "Practise company hiring rounds as game levels.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${lexend.variable} ${lilita.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">{children}</body>
    </html>
  );
}
