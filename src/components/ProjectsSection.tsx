import { useLanguage } from '@/hooks/useLanguage';
import { useState } from 'react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import type { OpenProject } from '@/data/projects';
import Phone from './Phone';

export default function ProjectsSection({ onOpen, projects }: OpenProject) {
  const { t } = useLanguage();
  const [list, setList] = useState(false);
  return (
    <section className="wrap block-section projects" id="projects">
      <div className="section-top">
        <h2>
          {t.selected}
          <span>.</span>
        </h2>
        <div className="switcher" role="group" aria-label={t.layout}>
          <button aria-label={t.grid} aria-pressed={!list} onClick={() => setList(false)}>
            <LayoutGrid />
          </button>
          <button aria-label={t.list} aria-pressed={list} onClick={() => setList(true)}>
            <List />
          </button>
        </div>
      </div>
      <div className={list ? 'project-list' : 'project-grid'}>
        {projects.map((project) => (
          <motion.button
            key={project.id}
            className={'card ' + project.id}
            aria-label={t.explore + ' ' + project.title}
            onClick={() => onOpen(project)}
            initial={{ y: 25 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.48, ease: [0.2, 0.72, 0.2, 1] }}
          >
            <span className="card-head">
              <span>
                <strong dir="ltr">{project.title}</strong>
                <span>{project.category}</span>
              </span>
              <span className="more">
                <Plus />
              </span>
            </span>
            {list ? (
              <span className="summary-text">{project.intro}</span>
            ) : (
              <span className="pair" aria-hidden="true">
                <Phone project={project} />
                <Phone project={project} index={1} />
              </span>
            )}
          </motion.button>
        ))}
      </div>
    </section>
  );
}
