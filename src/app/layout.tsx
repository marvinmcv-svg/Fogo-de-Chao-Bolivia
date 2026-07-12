import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PageLoader } from "@/components/site/page-loader";
import { ChatWidget } from "@/components/site/chat-widget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fogo de Chão Bolivia | Rodizio Brasileño · Santa Cruz de la Sierra",
  description:
    "Auténtica experiencia de churrasco rodizio al estilo gaúcho en Santa Cruz de la Sierra, Bolivia. Cortes premium a la parrilla, Market Table gourmet y la tradición centenaria del fuego.",
  keywords: [
    "Fogo de Chão",
    "Rodizio Bolivia",
    "churrasco Santa Cruz",
    "Brazilian steakhouse Bolivia",
    "parrilla gaúcha",
    "carnes premium Bolivia",
  ],
  authors: [{ name: "Fogo de Chão Bolivia" }],
  openGraph: {
    title: "Fogo de Chão Bolivia | Rodizio Brasileño",
    description:
      "La auténtica tradición del churrasco gaúcho en Santa Cruz de la Sierra. Fuego, cortes premium y hospitalidad brasileña.",
    siteName: "Fogo de Chão Bolivia",
    type: "website",
    locale: "es_BO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fogo de Chão Bolivia | Rodizio Brasileño",
    description:
      "La auténtica tradición del churrasco gaúcho en Santa Cruz de la Sierra.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="dark" data-scroll-behavior="smooth">
      <body
        className={`${inter.variable} ${playfair.variable} ${cormorant.variable} antialiased bg-background text-foreground font-sans`}
      >
        <PageLoader />
        {children}
        <ChatWidget />
        <Toaster />
      </body>
    </html>
  );
}
