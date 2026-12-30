import type { Project } from '@/data/projects';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

interface PhoneProps {
  project: Project;
  index?: number;
  direction?: number;
  priority?: boolean;
}
export default function Phone({ project, index = 0, direction = 1, priority = false }: PhoneProps) {
  const [file, label] = project.screens[index];
  const reduced = useReducedMotion();
  return (
    <span className="phone">
      <span className="glass">
        <span className="camera" />
        <span className="display">
          <AnimatePresence initial={false} custom={direction}>
            <motion.img
              key={file}
              src={'./apps/' + project.id + '/' + file}
              draggable={false}
              alt={project.title + ' · ' + label}
              loading={priority ? 'eager' : 'lazy'}
              custom={direction}
              variants={{
                enter: (d: number) => ({ x: reduced ? 0 : d * 100 + '%', opacity: 0 }),
                exit: (d: number) => ({ x: reduced ? 0 : -d * 100 + '%', opacity: 0 }),
              }}
              initial="enter"
              animate={{ x: 0, opacity: 1 }}
              exit="exit"
              transition={{ duration: reduced ? 0 : 0.34, ease: [0.2, 0.7, 0.3, 1] }}
            />
          </AnimatePresence>
        </span>
      </span>
    </span>
  );
}
