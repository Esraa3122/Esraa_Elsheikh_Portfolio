import { useLanguage } from '@/hooks/useLanguage';
import { Github, Linkedin, Mail } from 'lucide-react';

export const email = 'esraaelsheikh52@gmail.com';
export default function Socials() {
  const { t } = useLanguage();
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
      <a href={'mailto:' + email} aria-label={t.emailMe}>
        <Mail />
      </a>
    </div>
  );
}
