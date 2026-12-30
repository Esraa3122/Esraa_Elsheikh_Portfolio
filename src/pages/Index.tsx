import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ProjectDialog from '@/components/ProjectDialog';
import type { Project } from '@/data/projects';

export default function Index() {
  const [project, setProject] = useState<Project | null>(null);
  return (
    <>
      <a className="skip" href="#projects">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <HeroSection onOpen={setProject} />
        <ProjectsSection onOpen={setProject} />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      {project && <ProjectDialog project={project} onClose={() => setProject(null)} />}
    </>
  );
}
