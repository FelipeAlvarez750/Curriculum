import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Inteligencia artificial aplicada",
    skills: [
      "Desarrollo asistido con IA",
      "Diseño e iteración de prompts",
      "Prototipado de interfaces con IA",
      "Revisión y mejora de código",
      "Integración de funciones de IA en productos digitales",
    ],
  },
  {
    title: "Frontend",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Diseño Responsive",
    ],
  },
  {
    title: "Backend y APIs",
    skills: [
      "Node.js",
      "Express.js",
      ".NET",
      "C#",
      "Blazor Pages",  
      "APIs REST",
      "Autenticación JWT",
      "Prisma ORM",
      "Axios",
    ],
  },
  {
    title: "Bases de Datos y Nube",
    skills: [
      "SQL Server",
      "Azure SQL Database",
      "Azure App Service",
      "Vercel",
      "Diseño de Bases de Datos",
      "Despliegue en la Nube",
    ],
  },
  {
    title: "Herramientas y Frameworks",
    skills: [
      "Tailwind CSS",
      "Bootstrap",
      "Git",
      "GitHub",
      "Framer Motion",
      "AOS",
    ],
  },
  {
    title: "Desarrollo Web",
    skills: [
      "Implementación UI/UX",
      "Arquitectura Basada en Componentes",
      "Optimización de Rendimiento",
      "Accesibilidad Web",
      "Componentes Reutilizables",
      "Compatibilidad entre Navegadores",
    ],
  },
  {
    title: "Metodologías y Habilidades Blandas",
    skills: [
      "Agile",
      "Scrum",
      "Revisión de Código",
      "Depuración de Errores",
      "Resolución de Problemas",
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
          <Card key={category.title} className="p-6 hover:border-accent transition-all duration-300">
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
