import { useLanguage } from '@/hooks/useLanguage';
import SkillsSection from './SkillsSection';
export default function AboutSection() {
  const { t } = useLanguage();
  return (
    <section className="wrap block-section two" id="about">
      <div>
        <h2>
          {t.aboutMe}
          <span>.</span>
        </h2>
        <p className="bio">{t.bio}</p>
        <p className="bio">{t.focus}</p>
      </div>
      <SkillsSection />
    </section>
  );
}
