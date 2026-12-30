import { useLanguage } from '@/hooks/useLanguage';
import { useState, useRef } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import {
  Maximize2,
  Minimize2,
  ChevronLeft,
  ChevronRight,
  Github,
  MonitorPlay,
  Package,
  X,
  Check,
} from 'lucide-react';
import type { Project } from '@/data/projects';
import Phone from './Phone';

export default function ProjectDialog({ project, onClose }: { project: Project; onClose: () => void }) {
  const { t, rtl } = useLanguage();
  const [[index, direction], setScreen] = useState([0, 1]);
  const start = useRef<[number, number] | null>(null);
  const [zoom, setZoom] = useState(false);
  const axis = rtl ? -1 : 1;
  const count = project.screens.length;
  const repo = 'https://github.com/Esraa3122/' + project.repo;
  const opener = useRef(document.activeElement);
  function step(d: number) {
    setScreen(([current]) => [(current + d + count) % count, d]);
  }
  return (
    <Dialog.Root
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="overlay" />
        <Dialog.Content
          className={'dialog ' + project.id + (zoom ? ' enlarged' : '')}
          onEscapeKeyDown={(e) => {
            if (zoom) {
              e.preventDefault();
              setZoom(false);
            }
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true });
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
              e.preventDefault();
              step((e.key === 'ArrowLeft' ? -1 : 1) * axis);
            }
          }}
        >
          <Dialog.Close className="round close" aria-label={t.close}>
            <X />
          </Dialog.Close>
          <div className="dialog-scroll">
            <div className="stage">
              <button
                className="round expand"
                aria-label={zoom ? t.details : t.enlarge}
                onClick={() => setZoom(!zoom)}
              >
                {zoom ? <Minimize2 /> : <Maximize2 />}
              </button>
              <div className="gallery">
                <button className="round" aria-label={t.previous} onClick={() => step(-1)}>
                  <ChevronLeft />
                </button>
                <div
                  className="slide"
                  onPointerDown={(e) => {
                    start.current = [e.clientX, e.clientY];
                    e.currentTarget.setPointerCapture(e.pointerId);
                  }}
                  onPointerCancel={() => {
                    start.current = null;
                  }}
                  onPointerUp={(e) => {
                    if (!start.current) return;
                    const dx = e.clientX - start.current[0],
                      dy = e.clientY - start.current[1];
                    if (Math.abs(dx) > 35 && Math.abs(dx) > Math.abs(dy)) step((dx < 0 ? 1 : -1) * axis);
                    start.current = null;
                  }}
                >
                  <Phone project={project} priority index={index} direction={direction * axis} />
                </div>
                <button className="round" aria-label={t.next} onClick={() => step(1)}>
                  <ChevronRight />
                </button>
              </div>
              <p aria-live="polite">
                {project.screens[index][1]} ·{' '}
                <bdi dir="ltr">
                  {index + 1} / {count}
                </bdi>
              </p>
              <div className="dots">
                {project.screens.map(([file, title], i) => (
                  <button
                    key={file}
                    aria-current={i === index}
                    aria-label={t.show + ' ' + title}
                    onClick={() => setScreen([i, i > index ? 1 : -1])}
                  >
                    <span />
                  </button>
                ))}
              </div>
            </div>
            <div className="info">
              <p className="kicker">{project.category}</p>
              <Dialog.Title dir="ltr">
                {project.title}
                <span>.</span>
              </Dialog.Title>
              <Dialog.Description>{project.intro}</Dialog.Description>
              <ul>
                {project.highlights.map((line) => (
                  <li key={line}>
                    <Check />
                    {line}
                  </li>
                ))}
              </ul>
              <div className="chips">
                {project.stack.map((item) => (
                  <span dir="ltr" key={item}>
                    {item}
                  </span>
                ))}
              </div>
              <div className="actions">
                <a className="pill charcoal" href={repo} target="_blank" rel="noreferrer">
                  <Github />
                  {t.code}
                </a>
                {project.release && (
                  <a
                    className="pill outline"
                    href={repo + '/releases/latest'}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Package />
                    {t.release}
                  </a>
                )}
                {project.demo && (
                  <a
                    className="pill outline"
                    href={'https://canva.link/' + project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MonitorPlay />
                    {t.demo}
                  </a>
                )}
              </div>
              {project.illustrated && <small>{t.illustrative}</small>}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
