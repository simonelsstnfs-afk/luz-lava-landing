import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUZ & LAVA | Fotografía Editorial de Lujo en Tenerife",
  description: "Capturando la luz y el alma de Tenerife. Servicios de fotografía editorial, bodas de lujo, paisajes volcánicos y arquitectura minimalista.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="selection:bg-primary/30 antialiased font-serif">
        {children}
      </body>
    </html>
  );
}
