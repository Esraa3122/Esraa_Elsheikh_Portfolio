import { useLanguage } from '@/hooks/useLanguage';
import Socials from './Socials';
export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="wrap">
      <span>
        © {new Date().getFullYear()} {t.name}
      </span>
      <Socials />
      <a href="#home">{t.top}</a>
    </footer>
  );
}
