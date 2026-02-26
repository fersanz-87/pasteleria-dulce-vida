import type { Metadata } from "next";
import { Playfair_Display, Dancing_Script, Nunito } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dancingScript = Dancing_Script({
  variable: "--font-accent",
  subsets: ["latin"],
  display: "swap",
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pastelería La Dulce Vida | Pasteles Artesanales en Zacatecas",
  description:
    "Pastelería artesanal en el centro histórico de Zacatecas. Pasteles personalizados para bodas, XV años, cumpleaños, pan artesanal, postres y mesas de postres para eventos. Pedidos con 48 hrs de anticipación.",
  keywords: [
    "pastelería Zacatecas",
    "pasteles personalizados",
    "pastel de bodas Zacatecas",
    "pastel XV años",
    "pan artesanal Zacatecas",
    "mesa de postres",
    "repostería artesanal",
    "La Dulce Vida",
    "pasteles centro Zacatecas",
  ],
  openGraph: {
    title: "Pastelería La Dulce Vida | Pasteles Artesanales en Zacatecas",
    description:
      "Endulzamos tus momentos más especiales en el corazón de Zacatecas. Pasteles personalizados, pan artesanal y mesas de postres.",
    locale: "es_MX",
    type: "website",
    siteName: "Pastelería La Dulce Vida",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${playfairDisplay.variable} ${dancingScript.variable} ${nunito.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
