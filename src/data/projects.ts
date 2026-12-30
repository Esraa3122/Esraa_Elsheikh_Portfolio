export interface Project {
  id: string;
  title: string;
  category: string;
  repo: string;
  demo?: string;
  release?: boolean;
  illustrated?: boolean;
  intro: string;
  highlights: string[];
  stack: string[];
  screens: [file: string, caption: string][];
}

export type OpenProject = { onOpen: (project: Project) => void };

export const projects: Project[] = [
  {
    id: 'circuit',
    title: 'Circuit',
    category: 'E-commerce',
    repo: 'e_commerce_elect_Task9_Nti',
    release: true,
    intro:
      'A Flutter storefront that takes shoppers from discovering a product to placing a simulated order.',
    highlights: [
      'Search and filter the catalog by category.',
      'Keep favorites and shopping bags separate for each user.',
      'Change quantities and review the total before a test payment.',
    ],
    stack: ['Flutter', 'Dart', 'Cubit', 'REST API', 'SharedPreferences'],
    screens: [
      ['shop.png', 'Storefront'],
      ['details.png', 'Product details'],
      ['favorites.png', 'Favorites'],
      ['bag.png', 'Shopping bag'],
    ],
  },
  {
    id: 'chat',
    title: 'E-Chat',
    category: 'Messaging & social',
    repo: 'chat_app',
    release: true,
    demo: 'qan26gb75dqoksq',
    intro:
      'A messaging app I worked on during my iGenTech internship and continued developing in my own fork.',
    highlights: [
      'Chat privately or in groups with read receipts.',
      'Record, preview and share voice notes and photos.',
      'Publish stories, reply to posts and message a seller.',
    ],
    stack: ['Flutter', 'Cubit', 'Firebase Auth', 'Firestore', 'Cloudinary'],
    screens: [
      ['inbox.png', 'Conversations'],
      ['chat-dark.png', 'Voice messages'],
      ['feed.png', 'Community'],
      ['marketplace.png', 'Marketplace'],
    ],
  },
  {
    id: 'bookly',
    title: 'Bookly',
    category: 'Books & reading',
    repo: 'Bookly-App',
    release: true,
    intro:
      'A personal bookshelf with six offline classics and an online catalog powered by Google Books.',
    highlights: [
      'Search by title or author and save books for later.',
      'Pick up a chapter where you left off.',
      'Adjust the text size and reading background.',
    ],
    stack: ['Flutter', 'Cubit', 'Google Books API', 'Clean Architecture'],
    screens: [
      ['discover.jpg', 'Discover'],
      ['details.jpg', 'Book details'],
      ['library.jpg', 'Library'],
      ['paper.jpg', 'Reading mode'],
    ],
  },
  {
    id: 'breeze',
    title: 'Breeze',
    category: 'Weather',
    repo: 'Weather_App',
    release: true,
    intro:
      'A bilingual weather app for planning the next hour or the week ahead, with a background that reflects local conditions.',
    highlights: [
      'Compare hourly conditions with a seven-day outlook.',
      'Save cities and switch temperature units.',
      'Read a daily briefing in English or Arabic.',
    ],
    stack: ['Flutter', 'Dart', 'REST API', 'Localization'],
    screens: [
      ['today.png', 'Today'],
      ['week.png', 'Weekly forecast'],
      ['briefing.png', 'Daily briefing'],
      ['arabic.png', 'Arabic layout'],
    ],
  },
  {
    id: 'sakina',
    title: 'Sakina',
    category: 'Quran & prayer',
    repo: 'Sakina_Task12_Nti',
    release: true,
    intro: 'An Arabic reading companion with a page-turning Quran, daily remembrances and prayer times.',
    highlights: [
      'Turn pages and continue reading offline.',
      'Browse collections of dua and adhkar.',
      'Check prayer times and count tasbih.',
    ],
    stack: ['Flutter', 'Cubit', 'RTL layouts', 'Local storage'],
    screens: [
      ['cover.png', 'Home'],
      ['curl.png', 'Page turn'],
      ['times.png', 'Prayer times'],
      ['beads.png', 'Tasbih'],
    ],
  },
  {
    id: 'topamine',
    title: 'Topamine',
    category: 'Education',
    repo: 'topamine',
    demo: 'reff75yj1c6menx',
    illustrated: true,
    intro: 'My ITI graduation project brings students and teachers together in one learning platform.',
    highlights: [
      'Choose a course and enroll through Paymob.',
      'Follow video lessons, notes and PDFs with progress tracking.',
      'Manage courses, chat with students and review enrollment.',
    ],
    stack: ['Flutter', 'Firebase', 'Cubit', 'MVVM', 'Paymob'],
    screens: [
      ['shot0.png', 'Learning'],
      ['shot1.png', 'Tutors'],
      ['shot2.png', 'Enrollment'],
    ],
  },
  {
    id: 'life',
    title: 'Life Drop',
    category: 'Blood donation',
    repo: 'life_drop',
    demo: 'zl3pp0dgzh2vyyu',
    illustrated: true,
    intro: 'My university graduation project helps people find blood donors in their area.',
    highlights: [
      'Register as a donor and update availability.',
      'Narrow a search by location and blood type.',
      'Switch between Arabic and English.',
    ],
    stack: ['Flutter', 'Hive', 'Firebase Messaging', 'Localization'],
    screens: [
      ['shot3.png', 'Donor home'],
      ['shot4.png', 'Dark mode'],
    ],
  },
];
