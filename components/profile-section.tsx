"use client"

import { Card } from "@/components/ui/card"

export function ProfileSection() {
  return (
    <section className="animate-fade-in-up space-y-4" style={{ animationDelay: "0.1s" }}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Perfil Profesional</h2>
      <Card className="p-6">
        <p className="text-base leading-relaxed text-card-foreground text-pretty">
         Desarrollador Full Stack Junior con experiencia en React, TypeScript, Node.js, Express, SQL Server, .NET, C#, BLazor Pages y Azure. Experiencia construyendo aplicaciones web responsivas, APIs REST y soluciones empresariales para gestión de datos y procesos internos. Enfocado en la creación de interfaces modernas, componentes reutilizables, optimización de rendimiento y buenas prácticas de desarrollo. Capacidad para trabajar tanto en frontend como backend, integrando aplicaciones completas desplegadas en entornos de producción.
        </p>
      </Card>
    </section>
  )
}
