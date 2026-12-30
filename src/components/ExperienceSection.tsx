import { Briefcase, GraduationCap, Trophy } from 'lucide-react';

const experiences = [
  {
    type: 'work',
    title: 'Flutter Development Intern',
    organization: 'iGenTech',
    location: 'Giza, Sheikh Zayed, Egypt',
    period: 'Apr 2026 - Jun 2026',
    description:
      'Worked on messaging, media sharing and read receipts in a Flutter chat app with Firestore and Cubit.',
    icon: Briefcase,
    certificateUrl: null,
  },
  {
    type: 'work',
    title: 'Front-End & Cross-Platform Development',
    organization: 'ITI (Information Technology Institute)',
    location: 'Zagazig, Egypt',
    period: 'Feb 2025 - Aug 2025',
    description:
      'Intensive training in front-end web development and cross-platform mobile development, covering React.js, Flutter, and modern development practices.',
    icon: Briefcase,
    certificateUrl: 'https://drive.google.com/file/d/1ZcP7uY0op2zkyDxKsgu8Pu_xjE7FdJF3/view?usp=sharing',
  },
  {
    type: 'work',
    title: 'Mobile App Development Intern',
    organization: 'NTI (National Telecommunication Institute)',
    location: 'Mansoura, Egypt',
    period: 'Dec 2024 - Jan 2025',
    description:
      'Focused on mobile application development using Flutter framework, building cross-platform applications with clean architecture.',
    icon: Briefcase,
    certificateUrl: 'https://drive.google.com/file/d/1GznkS4qlR1ojil9WZlEBStxod_wSKs_R/view?usp=sharing',
  },
];

const education = [
  {
    type: 'education',
    title: 'B.Sc. in Statistics & Computer Science',
    organization: 'Mansoura University',
    location: 'Mansoura, Egypt',
    period: '2021 - 2024',
    description:
      "Bachelor's degree combining statistical analysis with computer science fundamentals, including algorithms, data structures, and software engineering.",
    icon: GraduationCap,
    certificateUrl: 'https://drive.google.com/file/d/1sqaUbDV3iLzUlEeORpHRYHV_h7BgRuGM/view?usp=sharing',
  },
  {
    type: 'achievement',
    title: 'ICPC Competitive Programming',
    organization: 'International Collegiate Programming Contest',
    location: 'Alexandria, Egypt',
    period: 'Participant',
    description:
      'Participated in ICPC competitive programming contests, developing strong problem-solving skills and algorithmic thinking.',
    icon: Trophy,
    certificateUrl:
      'https://drive.google.com/drive/folders/1-0vlYn91UmpwvQTCmrk9r_vD-osBsb5b?usp=sharing',
  },
];

const allItems = [...experiences, ...education];

export default function ExperienceSection() {
  return (
    <section id="experience" className="wrap block-section">
      <h2>
        Experience & education<span>.</span>
      </h2>
      <div className="timeline">
        {allItems.map(
          ({ title, organization, period, location, description, icon: Icon, certificateUrl }) => (
            <article key={title}>
              <div>
                <Icon />
                {period}
              </div>
              <div>
                <h3>{title}</h3>
                <b>
                  {organization} · {location}
                </b>
                <p>{description}</p>
              </div>
              {certificateUrl && (
                <a target="_blank" rel="noreferrer" href={certificateUrl}>
                  Certificate
                </a>
              )}
            </article>
          ),
        )}
      </div>
    </section>
  );
}
