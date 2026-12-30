import { Download, LayoutGrid, MapPin } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { projects, type OpenProject } from '@/data/projects';
import Orbit from './Orbit';
import Phone from './Phone';
import Socials from './Socials';

function Tools() {
  return (
    <>
      <span className="tile flutter" aria-hidden="true">
        <svg viewBox="0 0 80 90" fill="none">
          <path fill="#45CEFA" d="M49 2H75L19 58 6 45zM49 41H75L39 77 26 64z" />
          <path fill="#064C9A" d="M26 64 39 51 75 87H49z" />
          <path fill="#1685E3" d="M26 64 39 51 52 64 39 77z" />
          <path fill="#05366E" d="M39 77 52 64 57 69z" />
        </svg>
      </span>
      <span className="tile firebase" aria-hidden="true">
        <svg viewBox="0 0 80 90">
          <path
            fill="#FFCA28"
            d="M6 70 16 7Q17 1 20 6L32 28 40 14Q42 10 44 14L55 34 66 24Q70 20 71 25L77 71 42 89z"
          />
          <path fill="#FF8F00" d="M6 70 32 28 44 49z" />
          <path fill="#F65A19" d="M6 70 44 49 32 28 40 14Q42 10 44 14L55 34Z" />
          <path fill="#FFB300" d="M6 70 66 24Q70 20 71 25L77 71 42 89z" />
        </svg>
      </span>
    </>
  );
}

export default function HeroSection({ onOpen }: OpenProject) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0),
    y = useMotionValue(0);
  const rotateX = useSpring(y, { stiffness: 125, damping: 18 });
  const rotateY = useSpring(x, { stiffness: 125, damping: 18 });
  return (
    <section id="home" className="hero">
      <div className="wrap hero-inner">
        <div className="intro">
          <div className="available">
            <span />
            Available for work
          </div>
          <h1>
            Esraa Mosad<span>.</span>
          </h1>
          <p className="role">Flutter Developer</p>
          <p className="summary">
            I build cross-platform mobile apps with Flutter and Dart, from real-time chats to online
            stores.
          </p>
          <div className="actions">
            <a className="pill violet" href="#projects">
              <LayoutGrid />
              View projects
            </a>
            <a className="pill outline" href="./CV.pdf" download="Esraa_Mosad_Flutter_Developer_CV.pdf">
              <Download />
              Download CV
            </a>
          </div>
          <div className="intro-links">
            <Socials />
            <span className="location">
              <MapPin />
              Mansoura, Egypt
            </span>
          </div>
        </div>
        <div
          className="art"
          onPointerMove={(e) => {
            if (reduced || e.pointerType !== 'mouse') return;
            const box = e.currentTarget.getBoundingClientRect();
            x.set(((e.clientX - box.left) / box.width - 0.5) * 16);
            y.set((0.5 - (e.clientY - box.top) / box.height) * 16);
          }}
          onPointerLeave={() => {
            x.set(0);
            y.set(0);
          }}
        >
          <motion.div className="composition" style={{ rotateX, rotateY }}>
            <Orbit />
            <button
              className="featured"
              aria-label="Preview Circuit shopping app"
              onClick={() => onOpen(projects[0])}
            >
              <Phone project={projects[0]} priority />
            </button>
            <Tools />
            <div className="tap" aria-hidden="true">
              <svg viewBox="0 0 90 62" fill="none">
                <path
                  d="M4 26C10 55 31 60 36 40C40 25 21 29 27 44C33 61 63 46 83 9M64 17L84 6 85 27"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Tap to explore
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
