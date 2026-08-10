"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const projects = [
  {
    title: "Aclaración a tener en cuenta",
    description:
      "Por motivos de confidencialidad, los proyectos descritos a continuación no pueden ser publicados ni compartidos en repositorios públicos.",
  },

  {
    title:
      "Encuesta del servicio y experiencia general sobre la atención y productos cárnicos",
    description:
      "Se desarrolló un sistema para medir la satisfacción de los clientes, enfocado en la atención del personal y la calidad de los productos, obteniendo estadísticas reales y confiables.",
    tech: ["Next.js", "Blazor", "C#", "JavaScript", "CSS", "SQL Server"],
  },
  {
    title: "Dashboard Analítico",
    description:
      "Dashboard interactivo para el análisis de los datos de la encuesta, con visualizaciones en tiempo real, gráficos dinámicos de alta legibilidad y exportación de reportes. Diseño responsive y optimizado para el rendimiento.",
    tech: ["JavaScript", "Blazor", "C#", "CSS", "Next.js"],
  },
  {
    title: "Módulo ARMALO",
    description:
      "Módulo desarrollado para el sistema del restaurante que permite a los clientes armar su plato personalizado según sus preferencias, ingredientes y recetas disponibles. Se implementó con datos reales, lógica dinámica y un diseño elegante acorde a los requerimientos de la gerencia. Fue un módulo exitoso y bien recibido.",
    tech: ["JavaScript", "Blazor", "C#", "CSS", "Next.js"],

  },
]

export function ProjectsSection() {
  return (
    <section
      className="animate-fade-in-up space-y-6"
      style={{ animationDelay: "0.4s" }}
    >
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        Proyectos Desarrollados Durante Mi Experiencia Profesional
      </h2>

      <div className="grid gap-6 sm:grid-cols-1 lg:grid-cols-2">
        {projects.map((project, index) => (
          <Card
            key={index}
            className="p-6 hover:border-accent transition-all duration-300"
          >
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-card-foreground">
                {project.title}
              </h3>

              <p className="text-base leading-relaxed text-muted-foreground">
                {project.description}
              </p>

              {project.tech && (
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
