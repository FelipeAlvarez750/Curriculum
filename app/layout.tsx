import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"


export const metadata: Metadata = {
  title: "Felipe Patiño Álvarez | Desarrollador de software",
  description: "Portafolio y hoja de vida de Felipe Patiño Álvarez: desarrollo web full stack, aplicaciones, comercio electrónico e inteligencia artificial aplicada.",
  openGraph: {
    title: "Felipe Patiño Álvarez | Portafolio de desarrollo",
    description: "Proyectos, experiencia y habilidades de desarrollo de software e inteligencia artificial aplicada.",
    type: "website",
    locale: "es_CO",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
