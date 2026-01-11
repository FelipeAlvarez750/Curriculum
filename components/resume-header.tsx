"use client"

import { Mail, MapPin, Linkedin, Github, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ResumeHeader() {
  return (
    <header className="animate-fade-in-up space-y-6">
      <div className="space-y-2">
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl text-balance">
          Felipe Patiño Alvarez
        </h1>
        <p className="text-2xl font-medium text-muted-foreground">Desarrollador Frontend</p>
      </div>

      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <a
          href="mailto:felipealvarez3k@gmail.com"
          className="flex items-center gap-2 hover:text-accent transition-colors"
        >
          <Mail className="h-4 w-4" />
          felipealvarez3k@gmail.com
        </a>
        <span className="flex items-center gap-2">
          <MapPin className="h-4 w-4" />
          Medellin, Colombia
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" size="sm" asChild>
          <a href="https://www.linkedin.com/in/felipe-pati%C3%B1o-alvarez-a8ba603a2/" target="_blank" rel="noopener noreferrer">
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </a>
        </Button>
      </div>
    </header>
  )
}
