"use client"

import { Mail, MapPin } from "lucide-react"

export function Header() {
  return (
    <header className="animate-fade-in-up space-y-6">
      <div className="space-y-2">
        <h1 className="text-5xl font-bold tracking-tight text-foreground sm:text-6xl">
          Felipe Patiño Alvarez
        </h1>
        <p className="text-2xl font-medium text-muted-foreground">
          Desarrollador Full Stack Junior
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-6 text-base text-muted-foreground">
        <a
          href="mailto:felipealvarez3k@gmail.com"
          className="flex items-center gap-2 hover:text-accent transition-colors"
        >
          <Mail className="h-5 w-5" />
          <span className="font-medium">
            felipealvarez3k@gmail.com
          </span>
        </a>
        <div className="flex items-center gap-2">
          <MapPin className="h-5 w-5" />
          <span className="font-medium">
            Medellín, Colombia
          </span>
        </div>
      </div>
    </header>
  )
}
