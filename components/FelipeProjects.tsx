"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"

const projects = [
  {
    name: "Sellio",
    description: "Plataforma de comercio electrónico para que emprendedores creen y administren su tienda en línea desde un solo lugar. Reúne catálogo e inventario, ventas, pedidos, envíos y herramientas de personalización de tienda, incluida una opción de creación con IA. El panel facilita el seguimiento diario del negocio y la experiencia de compra.",
    images: [
      "/projects/sellio-store.webp",
      "/projects/sellio-login.webp",
      "/projects/sellio-dashboard.webp",
      "/projects/sellio-editor.webp",
      "/projects/sellio-products.webp",
    ],
    liveUrl: "",
    githubUrl: "",
    stack: ["E-commerce", "Panel administrativo", "Catálogo e inventario", "Gestión de ventas", "Personalización con IA"],
  },
  {
    name: "Drift",
    description: "Es una aplicación de gestión de tareas estilo Kanban, construida con un full stack moderno. Permite a los usuarios organizar su trabajo en tableros con columnas personalizables, crear y editar tareas, marcarlas como completadas y cambiar entre tema claro y oscuro.",
    images: [
      "/projects/drift-img1.webp",
      "/projects/drift-img3.webp",
      "/projects/drift-img2.webp",
    ],
    liveUrl: "https://drift-mu-lac.vercel.app",
    githubUrl: "https://github.com/FelipeAlvarez750/drift",
    stack: ["React 19 con TypeScript", "Tailwind CSS", "Sileo (notificaciones)", "Node.js con Express y TypeScript", "Prisma ORM v7", "Azure SQL", "Azure App Services", "JWT", "Vercel"],
  },

  {
    name: "CosmosView",
    description: "Es un panel de control para la exploración espacial creado con React. Obtiene datos en tiempo real de tres API de la NASA: la Imagen Astronómica del Día, fotos del rover de Marte y asteroides cercanos a la Tierra.",
    images: [
      "/projects/cosmo-img2.webp",
      "/projects/cosmo-img1.webp",
      "/projects/cosmo-img3.webp",
    ],
    liveUrl: "https://cosmos-view-five.vercel.app",
    githubUrl: "https://github.com/FelipeAlvarez750/cosmos-view",
    stack: ["React", "Tailwind CSS", "NASA APIs"],
  },

   {
    name: "FELIXCINE",
    description: "FELIXCINE es una landing page responsive para una plataforma ficticia de streaming. El proyecto esta pensado como pieza de portfolio frontend: combina una interfaz visual de cine, animaciones suaves, tarjetas dinamicas, carrusel de series, secciones promocionales y un sistema centralizado para administrar imagenes.",
    images: [
      "/projects/felix-img1.webp",
      "/projects/felix-img2.webp",
      "/projects/felix-img3.webp",
      "/projects/felix-img4.webp",
      "/projects/felix-img5.webp",
      "/projects/felix-img6.webp",
    ],
    liveUrl: "https://felixcine.vercel.app/",
    githubUrl: "https://github.com/FelipeAlvarez750/felixcine",
    stack: ["HTML 5", "CSS", "JS", "Bootstrap", "AOS", "Swiper", "Lucide Icons"],
  },
  // Próximo proyecto — rellenar cuando este listo
]

function Carousel({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0)

  const prev = () => setCurrent((i) => (i === 0 ? images.length - 1 : i - 1))
  const next = () => setCurrent((i) => (i === images.length - 1 ? 0 : i + 1))

  return (
    <div className="relative shrink-0 w-full sm:w-56 h-32 rounded-md overflow-hidden border border-border group">

      {/* Imagenes */}
      <div
        className="flex h-full transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, i) => (
          <div key={i} className="min-w-full h-full">
            <img
              src={src}
              alt={`Captura ${i + 1} del proyecto ${name}`}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Botones — solo visibles al hacer hover */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label={`Imagen anterior de ${name}`}
            className="absolute left-1 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs hover:bg-black/80"
          >
            ‹
          </button>
          <button
            onClick={next}
            aria-label={`Imagen siguiente de ${name}`}
            className="absolute right-1 top-1/2 -translate-y-1/2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs hover:bg-black/80"
          >
            ›
          </button>
        </>
      )}

      {/* Indicadores de puntos */}
      {images.length > 1 && (
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex gap-1">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Ver imagen ${i + 1} de ${name}`}
              className={`w-1.5 h-1.5 rounded-full transition-all ${i === current ? "bg-white" : "bg-white/40"
                }`}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export function FelipeProjects() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        Proyectos destacados
      </h2>

      <div className="space-y-4">
        {projects.map((project) => (
          <Card key={project.name} className="p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">

              <Carousel images={project.images} name={project.name} />

              <div className="space-y-2 flex-1">
                <h3 className="text-lg font-semibold text-foreground">
                  {project.name}
                </h3>

                <p className="text-sm text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2 py-1 rounded-full bg-muted text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-1">
                  {project.liveUrl && <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 hover:underline"
                  >
                    Ver proyecto
                  </a>}
                  {project.githubUrl && <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-500 hover:underline"
                  >
                    GitHub
                  </a>}
                  {!project.liveUrl && !project.githubUrl && <span className="text-xs text-muted-foreground">Vista previa del proyecto</span>}
                </div>
              </div>

            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
