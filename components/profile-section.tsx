"use client"

import { Card } from "@/components/ui/card"

export function ProfileSection() {
  return (
    <section className="animate-fade-in-up space-y-4" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Perfil Profesional</h2>
      <Card className="p-6">
        <p className="text-base leading-relaxed text-card-foreground text-pretty">
          Desarrollador Frontend apasionado principalmente por crear interfaces de usuario modernas,con diseños elegantes y totalmente responsive.
          Trabajo principalmente con JavaScript, React, Next.js, Bootstrap Tailwind y CSS puro, pero tambien he tenido la oportunidad de trabajar con diferentes lenguajes y tecnologias como lo son C#, .NET, Razor y Razor pages, con un enfoque en la experiencia de usuario,
          componentes reutilizables y código limpio. Comprometido con buenas practicas de desarrollo 
          web y optimización de rendimiento para entregar productos y trabajos de alta calidad. Siempre dispuesto a trabajar con nuevas herramientas y
           aprender sobre nuevas tecnologias.
        </p>
      </Card>
    </section>
  )
}
