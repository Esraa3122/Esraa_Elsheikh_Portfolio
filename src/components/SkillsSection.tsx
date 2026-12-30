import { Smartphone, Globe, Wrench, Database } from 'lucide-react';

const skillCategories = [
  {
    title: 'Mobile Development',
    icon: Smartphone,
    skills: ['Flutter', 'Dart', 'OOP', 'BLoC', 'Cubit', 'MVVM', 'Clean Architecture'],
  },
  {
    title: 'Frontend Development',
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
    title: 'Tools & Workflow',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Postman', 'Agile', 'Scrum', 'VS Code', 'Android Studio'],
  },
  {
    title: 'Backend Development',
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
];

export default function SkillsSection() {
  return (
    <div id="skills">
      {skillCategories.map(({ title, skills, icon: Icon }, i) => (
        <details key={title} open={i === 0}>
          <summary>
            <Icon />
            {title}
          </summary>
          <div className="chips">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
