import { Github, Linkedin, Mail } from 'lucide-react';

export const email = 'esraaelsheikh52@gmail.com';
export default function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/Esraa3122" aria-label="GitHub" target="_blank" rel="noreferrer">
        <Github />
      </a>
      <a
        href="https://www.linkedin.com/in/israa-al-sheikh-90baba231/"
        aria-label="LinkedIn"
        target="_blank"
        rel="noreferrer"
      >
        <Linkedin />
      </a>
      <a href={'mailto:' + email} aria-label="Email Esraa">
        <Mail />
      </a>
    </div>
  );
}
