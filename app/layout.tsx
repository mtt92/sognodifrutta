import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sogno di Frutta | Bottega di Frutta e Verdura - Genova Centro",
  description: "La freschezza ha un nuovo indirizzo nel cuore dei Caruggi. Frutta e verdura selezionata, sapori di stagione nel centro storico di Genova.",
  keywords: "frutta, verdura, Genova, centro storico, caruggi, frutta di stagione, bottega, bio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${inter.variable} font-inter antialiased bg-stone-50 text-stone-800`}
      >
        {children}
      </body>
    </html>
  );
}
