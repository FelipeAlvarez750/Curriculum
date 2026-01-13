"use client"

import { Mail, Linkedin, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function ContactLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex flex-wrap gap-3 ${compact ? "justify-center" : ""}`}>
      <Button variant="outline" size="sm" asChild>
        <a
          href="https://www.linkedin.com/in/felipe-pati%C3%B1o-alvarez-a8ba603a2/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Linkedin className="mr-2 h-4 w-4" />
          LinkedIn
        </a>
      </Button>
      <Button variant="outline" size="sm" asChild>
        <a
          href="https://wa.me/573108479694?text=Hola%20Felipe,%20vi%20tu%20CV%20y%20me%20gustaria%20contactarte"
          target="_blank"
          rel="noopener noreferrer"
        >
          <MessageCircle className="mr-2 h-4 w-4" />
          WhatsApp
        </a>
      </Button> 
    </div>
  )
}
