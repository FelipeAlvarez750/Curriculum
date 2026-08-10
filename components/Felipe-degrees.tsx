"use client"

import { Card } from "@/components/ui/card"

export function FelipeDegrees() {
  return (
    <section className="space-y-4">
      <h2 className="text-3xl font-bold tracking-tight text-foreground">
        Grados y Certificaciones
      </h2>

      <Card className="p-6">
        <div className="space-y-3">

          <a
            href="https://drive.google.com/file/d/1rlaqFuTElPQZZrW0LfTWXMROkGqpKo4Q/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-500 hover:underlines"
          >
            Bachillerato
          </a>
        
          <a
            href="https://drive.google.com/file/d/1k4tXykO2RFPqG-VU82Uc8-IMZmpdbvtJ/view?usp=drive_link"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-500 hover:underline"
          >
Tecnólogo en Análisis y Desarrollo de Software
          </a>
        <p>SENA — Servicio Nacional de Aprendizaje</p>
        <p>2023 - 2025</p>
        </div>
      </Card>
    </section>
  )
}