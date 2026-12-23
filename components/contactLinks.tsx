"use client"

import { Linkedin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex flex-wrap gap-3 justify-center">
        <a href="https://www.linkedin.com/in/felipe-pati%C3%B1o-alvarez-a8ba603a2/" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </Button>
        </a>
        <a href="https://wa.me/573108479694?text=Hola%20Felipe,%20vi%20tu%20CV%20y%20me%20gustaria%20contactarte" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <MessageCircle className="mr-2 h-4 w-4" />
            WhatsApp
          </Button>
        </a>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-border shadow-xl">
          <Image
            src="/projects/cv-imagen.webp"
            alt="Felipe Patiño"
            width={128}
            height={128}
            className="object-cover w-full h-full"
            priority
          />
        </div>
        <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-background" />
      </div>
      <div className="flex flex-wrap gap-3 justify-center">
        <a href="https://www.linkedin.com/in/felipe-pati%C3%B1o-alvarez-a8ba603a2/" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <Linkedin className="mr-2 h-4 w-4" />
            LinkedIn
          </Button>
        </a>
        <a href="https://wa.me/573108479694?text=Hola%20Felipe,%20vi%20tu%20CV%20y%20me%20gustaria%20contactarte" target="_blank" rel="noopener noreferrer">
          <Button variant="outline" size="sm">
            <MessageCircle className="mr-2 h-4 w-4" />
            WhatsApp
          </Button>
        </a>
      </div>
    </div>
  )
}
