"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Desarrollador Frontend",
    company: "Antioqueña de porcinos - Porcicarnes",
    period: "Junio 2025 - Diciembre 2025",
    location: "Medellin, Colombia",
    description:
      "Participé en el desarrollo de módulos para un sistema de gestión de pedidos para restaurantes, colaborando en la implementación de nuevas funcionalidades y mejoras dentro de la plataforma. Mi responsabilidad principal fue desarrollar y mantener interfaces alineadas con los estándares visuales y la arquitectura existente del proyecto, garantizando consistencia en el diseño, experiencia de usuario y reutilización de componentes. Trabajé siguiendo buenas prácticas de desarrollo, patrones definidos por el equipo y una estructura de software orientada al mantenimiento y escalabilidad. Además, participé en la integración de información dinámica proveniente de bases de datos SQL Server para la gestión de productos, precios, colores, meseros y demás elementos del sistema.",

    achievements: [
      "Desarrollo de módulos para un sistema de gestión de pedidos utilizado en un restaurante.",
      "Creación y mantenimiento de interfaces responsivas para tablets, computadores, TVs y dispositivos móviles.",
      "Implementación de componentes reutilizables utilizando C# y Blazor.",
      "Mejora de la experiencia de usuario mediante optimización de estilos, navegación y diseño visual.",
      "Colaboración con equipos de desarrollo siguiendo metodologías ágiles y buenas prácticas de programación."
    ],

    tech: ["C#", "Blazor", "Next.js", "CSS", "Bootstrap", "JavaScript", "SQL Server"]

  },
]

export function ExperienceSection() {
  return (
    <section className="animate-fade-in-up space-y-6" style={{ animationDelay: "0.2s" }}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Experiencia Laboral</h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <Card key={index} className="p-6 hover:border-accent transition-all duration-300">
            <div className="space-y-4">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground">{exp.title}</h3>
                  <p className="text-base font-medium text-accent">{exp.company}</p>
                </div>
                <div className="text-sm text-muted-foreground text-right">
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </div>
              </div>

              <p className="text-base leading-relaxed text-muted-foreground text-pretty">{exp.description}</p>

              <div>
                <h4 className="mb-2 text-sm font-semibold text-card-foreground">Logros principales:</h4>
                <ul className="space-y-1 list-disc list-inside text-sm text-muted-foreground">
                  {exp.achievements.map((achievement, i) => (
                    <li key={i} className="leading-relaxed">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 pt-2">
                {exp.tech.map((tech) => (
                  <Badge key={tech} variant="secondary">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
