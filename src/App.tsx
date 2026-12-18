import CertificateCarousel from './components/CertificateCarousel'
import Backdrop from './components/Backdrop'
import { useState } from 'react'
import { ArrowUp } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection, { ExperienceSection } from './components/AboutSection'
import SkillsSection, { AchievementsSection } from './components/SkillsSection'
import ProjectsSection, { Details } from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import type { Project } from './lib/content'

export default function App() {
  const [selected, setSelected] = useState<Project | null>(null)
  return (
    <>
      <a href="#projects" className="skip">
        Skip to work
      </a>
      <Backdrop />
      <Navbar />
      <main className="wrap">
        <HeroSection />
        <ProjectsSection show={setSelected} active={!selected} />
        <CertificateCarousel />
        <AchievementsSection />
        <AboutSection />
        <SkillsSection show={setSelected} />
        <ExperienceSection show={setSelected} />
        <ContactSection />
      </main>
      <footer className="wrap row">
        <small>© {new Date().getFullYear()} Rainiel Jevson Bernales</small>
        <a href="#home">
          Back to top <ArrowUp />
        </a>
      </footer>
      {selected && (
        <Details project={selected} close={() => setSelected(null)} />
      )}
    </>
  )
}
