import { useState } from 'react';
import { LayoutGrid, List, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { projects, type OpenProject } from '@/data/projects';
import Phone from './Phone';

export default function ProjectsSection({ onOpen }: OpenProject) {
  const [list, setList] = useState(false);
  return (
    <section className="wrap block-section projects" id="projects">
      <div className="section-top">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="switcher" role="group" aria-label="Project layout">
          <button aria-label="Grid view" aria-pressed={!list} onClick={() => setList(false)}>
            <LayoutGrid />
          </button>
          <button aria-label="List view" aria-pressed={list} onClick={() => setList(true)}>
            <List />
          </button>
        </div>
      </div>
      <div className={list ? 'project-list' : 'project-grid'}>
        {projects.map((project) => (
          <motion.button
            key={project.id}
            className={'card ' + project.id}
            aria-label={'Explore ' + project.title}
            onClick={() => onOpen(project)}
            initial={{ y: 25 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.48, ease: [0.2, 0.72, 0.2, 1] }}
          >
            <span className="card-head">
              <span>
                <strong>{project.title}</strong>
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
