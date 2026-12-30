import { useLanguage } from '@/hooks/useLanguage';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ProjectsSection from '@/components/ProjectsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import ProjectDialog from '@/components/ProjectDialog';
import { projectsFor } from '@/data/projects';

export default function Index() {
  const { t, language } = useLanguage();
  const [selected, setSelected] = useState<string | null>(null);
  const projects = projectsFor(language);
  const project = projects.find((item) => item.id === selected);
  return (
    <>
      <a className="skip" href="#projects">
        {t.skip}
      </a>
      <Navbar />
      <main>
        <HeroSection projects={projects} onOpen={(item) => setSelected(item.id)} />
        <ProjectsSection projects={projects} onOpen={(item) => setSelected(item.id)} />
        <AboutSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
      {project && <ProjectDialog project={project} onClose={() => setSelected(null)} />}
    </>
  );
}
