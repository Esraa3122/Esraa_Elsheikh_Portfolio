import type { Language } from '@/hooks/useLanguage';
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

export type OpenProject = { projects: Project[]; onOpen: (project: Project) => void };

type ProjectCopy = Pick<Project, 'category' | 'intro' | 'highlights'>;
type Entry = Omit<Project, keyof ProjectCopy | 'screens'> &
  Record<Language, ProjectCopy> & {
    screens: ({ file: string } & Record<Language, string>)[];
  };
const catalog: Entry[] = [
  {
    id: 'circuit',
    title: 'Circuit',
    repo: 'e_commerce_elect_Task9_Nti',
    release: true,
    stack: ['Flutter', 'Dart', 'Cubit', 'REST API', 'SharedPreferences'],
    en: {
      category: 'E-commerce',
      intro:
        'A Flutter storefront that takes shoppers from discovering a product to placing a simulated order.',
      highlights: [
        'Search and filter the catalog by category.',
        'Keep favorites and shopping bags separate for each user.',
        'Change quantities and review the total before a test payment.',
      ],
    },
    ar: {
      category: 'التسوّق الإلكتروني',
      intro:
        'متجر طوّرته باستخدام Flutter يتيح للمستخدم تصفّح المنتجات وتقديم طلب عبر تجربة دفع تحاكي الشراء الفعلي.',
      highlights: [
        'البحث في المنتجات وتصفيتها حسب الفئة.',
        'سلة ومفضلة مستقلتان لكل حساب.',
        'تعديل الكميات ومراجعة الإجمالي قبل تجربة الدفع.',
      ],
    },
    screens: [
      { file: 'shop.png', en: 'Storefront', ar: 'واجهة المتجر' },
      { file: 'details.png', en: 'Product details', ar: 'تفاصيل المنتج' },
      { file: 'favorites.png', en: 'Favorites', ar: 'المفضلة' },
      { file: 'bag.png', en: 'Shopping bag', ar: 'سلة التسوّق' },
    ],
  },
  {
    id: 'chat',
    title: 'E-Chat',
    repo: 'chat_app',
    release: true,
    demo: 'qan26gb75dqoksq',
    stack: ['Flutter', 'Cubit', 'Firebase Auth', 'Firestore', 'Cloudinary'],
    en: {
      category: 'Messaging & social',
      intro:
        'A messaging app I worked on during my iGenTech internship and continued developing in my own fork.',
      highlights: [
        'Chat privately or in groups with read receipts.',
        'Record, preview and share voice notes and photos.',
        'Publish stories, reply to posts and message a seller.',
      ],
    },
    ar: {
      category: 'المحادثات والتواصل',
      intro:
        'تطبيق محادثات شاركت في تطويره خلال تدريبي في iGenTech، وواصلت العمل عليه في نسختي الخاصة على GitHub.',
      highlights: [
        'محادثات فردية وجماعية مع مؤشرات قراءة الرسائل.',
        'تسجيل الرسائل الصوتية ومعاينتها ومشاركة الصور.',
        'نشر القصص والتفاعل مع المنشورات ومراسلة البائعين.',
      ],
    },
    screens: [
      { file: 'inbox.png', en: 'Conversations', ar: 'المحادثات' },
      { file: 'chat-dark.png', en: 'Voice messages', ar: 'الرسائل الصوتية' },
      { file: 'feed.png', en: 'Community', ar: 'المجتمع' },
      { file: 'marketplace.png', en: 'Marketplace', ar: 'المتجر' },
    ],
  },
  {
    id: 'bookly',
    title: 'Bookly',
    repo: 'Bookly-App',
    release: true,
    stack: ['Flutter', 'Cubit', 'Google Books API', 'Clean Architecture'],
    en: {
      category: 'Books & reading',
      intro:
        'A personal bookshelf with six offline classics and an online catalog powered by Google Books.',
      highlights: [
        'Search by title or author and save books for later.',
        'Pick up a chapter where you left off.',
        'Adjust the text size and reading background.',
      ],
    },
    ar: {
      category: 'الكتب والقراءة',
      intro:
        'مكتبة شخصية تضم ستة كتب كلاسيكية للقراءة دون إنترنت، مع إمكانية البحث في فهرس Google Books.',
      highlights: [
        'البحث باسم الكتاب أو المؤلف وحفظ الكتب لوقت لاحق.',
        'استئناف القراءة من آخر موضع توقفت عنده.',
        'تغيير حجم الخط وخلفية القراءة.',
      ],
    },
    screens: [
      { file: 'discover.jpg', en: 'Discover', ar: 'اكتشاف الكتب' },
      { file: 'details.jpg', en: 'Book details', ar: 'تفاصيل الكتاب' },
      { file: 'library.jpg', en: 'Library', ar: 'المكتبة' },
      { file: 'paper.jpg', en: 'Reading mode', ar: 'وضع القراءة' },
    ],
  },
  {
    id: 'breeze',
    title: 'Breeze',
    repo: 'Weather_App',
    release: true,
    stack: ['Flutter', 'Dart', 'REST API', 'Localization'],
    en: {
      category: 'Weather',
      intro:
        'A bilingual weather app for planning the next hour or the week ahead, with a background that reflects local conditions.',
      highlights: [
        'Compare hourly conditions with a seven-day outlook.',
        'Save cities and switch temperature units.',
        'Read a daily briefing in English or Arabic.',
      ],
    },
    ar: {
      category: 'الطقس',
      intro:
        'تطبيق طقس بالعربية والإنجليزية يعرض توقّعات الساعات والأيام القادمة، وتتغيّر خلفيته حسب حالة الجو.',
      highlights: [
        'متابعة الطقس بالساعة وتوقّعات الأسبوع.',
        'حفظ المدن وتغيير وحدة قياس الحرارة.',
        'قراءة ملخص يومي باللغتين.',
      ],
    },
    screens: [
      { file: 'today.png', en: 'Today', ar: 'طقس اليوم' },
      { file: 'week.png', en: 'Weekly forecast', ar: 'توقّعات الأسبوع' },
      { file: 'briefing.png', en: 'Daily briefing', ar: 'الملخص اليومي' },
      { file: 'arabic.png', en: 'Arabic layout', ar: 'الواجهة العربية' },
    ],
  },
  {
    id: 'sakina',
    title: 'Sakina',
    repo: 'Sakina_Task12_Nti',
    release: true,
    stack: ['Flutter', 'Cubit', 'RTL layouts', 'Local storage'],
    en: {
      category: 'Quran & prayer',
      intro:
        'An Arabic reading companion with a page-turning Quran, daily remembrances and prayer times.',
      highlights: [
        'Turn pages and continue reading offline.',
        'Browse collections of dua and adhkar.',
        'Check prayer times and count tasbih.',
      ],
    },
    ar: {
      category: 'القرآن ومواقيت الصلاة',
      intro: 'تطبيق عربي يجمع قراءة المصحف بتأثير تقليب الصفحات مع الأذكار اليومية ومواقيت الصلاة.',
      highlights: [
        'تقليب صفحات المصحف ومواصلة القراءة دون إنترنت.',
        'تصفّح الأدعية والأذكار.',
        'متابعة مواقيت الصلاة واستخدام المسبحة الإلكترونية.',
      ],
    },
    screens: [
      { file: 'cover.png', en: 'Home', ar: 'الرئيسية' },
      { file: 'curl.png', en: 'Page turn', ar: 'تقليب الصفحات' },
      { file: 'times.png', en: 'Prayer times', ar: 'مواقيت الصلاة' },
      { file: 'beads.png', en: 'Tasbih', ar: 'المسبحة' },
    ],
  },
  {
    id: 'topamine',
    title: 'Topamine',
    repo: 'topamine',
    demo: 'reff75yj1c6menx',
    illustrated: true,
    stack: ['Flutter', 'Firebase', 'Cubit', 'MVVM', 'Paymob'],
    en: {
      category: 'Education',
      intro: 'My ITI graduation project brings students and teachers together in one learning platform.',
      highlights: [
        'Choose a course and enroll through Paymob.',
        'Follow video lessons, notes and PDFs with progress tracking.',
        'Manage courses, chat with students and review enrollment.',
      ],
    },
    ar: {
      category: 'التعليم',
      intro: 'مشروع تخرّجي من معهد تكنولوجيا المعلومات. منصة تعليمية تجمع الطلاب والمدرّسين في مكان واحد.',
      highlights: [
        'اختيار دورة والاشتراك فيها بالدفع عبر Paymob.',
        'متابعة دروس الفيديو والملاحظات وملفات PDF وتتبّع التقدّم.',
        'إدارة الدورات ومراسلة الطلاب ومراجعة الاشتراكات.',
      ],
    },
    screens: [
      { file: 'shot0.png', en: 'Learning', ar: 'التعلّم' },
      { file: 'shot1.png', en: 'Tutors', ar: 'المدرّسون' },
      { file: 'shot2.png', en: 'Enrollment', ar: 'الاشتراك' },
    ],
  },
  {
    id: 'life',
    title: 'Life Drop',
    repo: 'life_drop',
    demo: 'zl3pp0dgzh2vyyu',
    illustrated: true,
    stack: ['Flutter', 'Hive', 'Firebase Messaging', 'Localization'],
    en: {
      category: 'Blood donation',
      intro: 'My university graduation project helps people find blood donors in their area.',
      highlights: [
        'Register as a donor and update availability.',
        'Narrow a search by location and blood type.',
        'Switch between Arabic and English.',
      ],
    },
    ar: {
      category: 'التبرّع بالدم',
      intro: 'مشروع تخرّجي من الجامعة، ويساعد المستخدمين على العثور على متبرّعين بالدم في منطقتهم.',
      highlights: [
        'تسجيل بيانات المتبرّع وتحديد مدى استعداده للتبرّع.',
        'البحث حسب الموقع وفصيلة الدم.',
        'التبديل بين العربية والإنجليزية.',
      ],
    },
    screens: [
      { file: 'shot3.png', en: 'Donor home', ar: 'الصفحة الرئيسية للمتبرّع' },
      { file: 'shot4.png', en: 'Dark mode', ar: 'الوضع الداكن' },
    ],
  },
];

export function projectsFor(language: Language): Project[] {
  return catalog.map(({ en, ar, screens, ...project }) => ({
    ...project,
    ...(language === 'ar' ? ar : en),
    screens: screens.map((screen) => [screen.file, screen[language]] as [string, string]),
  }));
}
