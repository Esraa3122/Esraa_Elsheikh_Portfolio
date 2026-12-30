import { useLanguage } from '@/hooks/useLanguage';
import { Smartphone, Globe, Wrench, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'mobile',
    icon: Smartphone,
    skills: ['Flutter', 'Dart', 'OOP', 'BLoC', 'Cubit', 'MVVM', 'Clean Architecture'],
  },
  {
    title: 'frontend',
    icon: Globe,
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'React.js',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
    ],
  },
  {
    title: 'tools',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Postman', 'Agile', 'Scrum', 'VS Code', 'Android Studio'],
  },
  {
    title: 'backend',
    icon: Database,
    skills: [
      'Firebase',
      'Cloud Firestore',
      'Firebase Auth',
      'FCM',
      'REST API',
      'Cloudinary',
      'Paymob',
      'GraphQL',
      'Node.js',
      'Express.js',
      'MongoDB',
    ],
  },
] as const;

export default function SkillsSection() {
  const { t } = useLanguage();
  return (
    <div id="skills">
      {skillCategories.map(({ title, skills, icon: Icon }, i) => (
        <details key={title} open={i === 0}>
          <summary>
            <Icon />
            {t[title]}
          </summary>
          <div className="chips">
            {skills.map((skill) => (
              <span dir="ltr" key={skill}>
                {skill}
              </span>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
