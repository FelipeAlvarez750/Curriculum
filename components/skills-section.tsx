"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Lenguajes & Frameworks",
    skills: ["JavaScript", "React", "Next.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    title: "Herramientas & Tecnologías",
    skills: ["Tailwind CSS", "Git & GitHub","Figma"],
  },
  {
    title: "Especialización Frontend",
    skills: [
      "Diseño responsive",
      "UI/UX Implementacion",
      "Optimization de rendimiento",
      "Accesibilidad web",
      "Aplicaciones web progresivas",
    ],
  },
  {
    title: "Metodologías",
    skills: [
      "Agile/Scrum",
      "Desarrollo impulsado por componentes",
      "Pruebas (debugging - manuales)",
      "Revisión de codigo",
      "Trabajo en Equipo",
      "Comunicación Efectiva",
    ],
  },
]

export function SkillsSection() {
  return (
    <section className="animate-fade-in-up space-y-6" style={{ animationDelay: "0.3s" }}>
      <h2 className="text-3xl font-bold tracking-tight text-foreground">Habilidades Técnicas</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {skillCategories.map((category, index) => (
          <Card key={index} className="p-6 hover:border-accent transition-all duration-300">
            <h3 className="mb-4 text-lg font-semibold text-card-foreground">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge key={skill} variant="outline" className="text-sm">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
