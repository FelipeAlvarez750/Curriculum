"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Desarrolador Frontend Jr.",
    company: "Antioqueña de porcinos - Porcicarnes",
    period: "Junio 2025 - Diciembre 2025",
    location: "Medellin, Colombia",
description:
  "Mi paso por esta empresa fue una experiencia muy gratificante, ya que en las tareas asignadas siempre obtuve buenos resultados, cumpliendo con los tiempos de entrega establecidos. Además, aporté ideas y propuestas que ayudaron a mejorar la forma en que se desarrollaban algunos módulos del sistema. Mi principal responsabilidad fue la creación de módulos para un sistema de gestión de pedidos para un restaurante, proyecto que la empresa se encontraba desarrollando en ese momento. Durante este proceso, contribuí al diseño visual del sistema, utilizando una paleta de colores coherente con las demás vistas y creando interfaces modernas, elegantes e intuitivas, buscando siempre que la experiencia del usuario fuera clara y agradable, y que todo se integrara de manera armoniosa con el resto del sistema.",

achievements: [
  "Rediseño visual de una plataforma web principalmente pensada para usarse en tablets, para hacerla más atractiva y fácil de usar",
  "Creación de componentes reutilizables para mantener un diseño consistente mediante un frameWord de C# llamado Blazor",
  "Mejora en el codigo, estilos y en la experiencia general del usuario",
 "Datos dinámicos del restaurante, incluyendo información de meseros, precios, colores y platos, todos gestionados y actualizados directamente desde la base de datos en SQL.",
  "Diseño resposnive en todo tipo de dispositivos"
],

tech: ["C#","Blazor", "Next.js", "CSS", "Bootstrap", "JavaScript", "SQL Server"]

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
