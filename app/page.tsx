import {Header} from "@/components/header"
import { ContactLinks } from "@/components/contactLinks"
import { ProfileSection } from "@/components/profile-section"
import { FelipeDegrees } from "@/components/Felipe-degrees"
import { ExperienceSection } from "@/components/experience-section"
import { SkillsSection } from "@/components/skills-section"
import { ProjectsSection } from "@/components/projects-section"
import { DarkModeToggle } from "@/components/dark-mode-toggle"
import { FelipeProjects } from "@/components/FelipeProjects"

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background">
      <DarkModeToggle />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          <div className="flex-1">
            <Header />
          </div>
          <div className="flex-shrink-0">
            <ContactLinks />
          </div>
        </div>
        <div className="mt-12 space-y-12">
          <ProfileSection />
          <FelipeDegrees />
          <ExperienceSection />
          <FelipeProjects />
          <SkillsSection />
          <ProjectsSection />
        </div>
        <footer className="mt-16 border-t border-border pt-8 pb-8 text-center text-sm text-muted-foreground">
          <div className="flex justify-center">
            <ContactLinks compact />
          </div>
          <br />
          <p>© 2025 · Desarrollado con Next.js y React</p>
        </footer>
      </div>
    </div>
  )
}
