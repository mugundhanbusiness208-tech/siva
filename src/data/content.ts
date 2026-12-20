// All copy on the site comes from Sivakumar's resume (Sivakumar_S_Resume_Updated.pdf).

export const profile = {
  name: 'Sivakumar S',
  role: 'Flutter Developer',
  email: 'siva141010@gmail.com',
  phone: '+91 6382982390',
  phoneHref: 'tel:+916382982390',
  whatsapp: '916382982390',
  location: 'Lawspet, Puducherry, India',
  github: 'https://github.com/Siva1014',
  githubHandle: 'Siva1014',
  resume: '/assets/Sivakumar_S_Resume.pdf',
  photo: '/assets/siva.jpeg',
  portrait: '/assets/siva-cutout.png', // transparent cut-out used for the hero particle portrait
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'play', label: 'Play' },
  { id: 'contact', label: 'Contact' },
] as const

export const bio = [
  'I build fast, cross-platform mobile apps and responsive websites with Flutter and Dart — and I ship them. From an HR management app live on the Google Play Store to real-time vehicle tracking on Google Maps, my work goes all the way from the first widget to production.',
  'Modern mobile engineering needs more than a clean UI: it needs predictable state with Riverpod, a Clean Architecture that stays maintainable, solid Firebase and REST API integrations, and interfaces that feel right on every screen size.',
]

export const stats = [
  { value: '1.5+', label: 'Years building with Flutter' },
  { value: '3', label: 'Apps live on Google Play' },
  { value: '2', label: 'Professional roles' },
]

export const experience = [
  {
    role: 'Flutter & Web Developer',
    company: 'Getit Media Solutions',
    period: 'Jun 2026 — Dec 2026',
    place: 'Puducherry, India',
    points: [
      'Built and deployed a Flutter mobile application to the Google Play Store.',
      'Designed and developed responsive websites with HTML, CSS and JavaScript.',
      'Improved mobile-friendly layouts and responsiveness across devices.',
      'Owned app UI development, feature implementation and website maintenance.',
    ],
  },
  {
    role: 'Flutter Developer Intern',
    company: 'Relie Tech',
    period: 'Jun 2025 — Apr 2026',
    place: 'Puducherry, India',
    points: [
      'Developed cross-platform mobile applications using Flutter and Dart.',
      'Worked on Firebase integration, REST APIs and responsive UI development.',
    ],
  },
]

export const education = {
  degree: 'B.Tech — Computer Science Engineering',
  school: 'Christ College of Engineering and Technology, Puducherry',
  year: '2024',
}

export type IconName =
  | 'flutter' | 'dart' | 'layers' | 'firebase' | 'database' | 'bell' | 'map'
  | 'api' | 'code' | 'git' | 'github' | 'phone' | 'globe' | 'rocket' | 'bolt'
  | 'shield' | 'bug' | 'cube' | 'android' | 'tool'

export const stackRows: { label: string; icon: IconName }[][] = [
  [
    { label: 'Flutter', icon: 'flutter' },
    { label: 'Dart', icon: 'dart' },
    { label: 'Riverpod', icon: 'cube' },
    { label: 'Notifier / AsyncNotifier', icon: 'bolt' },
    { label: 'Clean Architecture', icon: 'layers' },
    { label: 'Modular & Reusable Code', icon: 'cube' },
    { label: 'Reusable Components', icon: 'layers' },
  ],
  [
    { label: 'Firebase', icon: 'firebase' },
    { label: 'Firebase Authentication', icon: 'shield' },
    { label: 'Cloud Firestore', icon: 'database' },
    { label: 'Realtime Database', icon: 'database' },
    { label: 'Push Notifications (FCM)', icon: 'bell' },
    { label: 'Remote Config', icon: 'tool' },
    { label: 'Google Maps SDK', icon: 'map' },
  ],
  [
    { label: 'REST APIs', icon: 'api' },
    { label: 'Dio', icon: 'api' },
    { label: 'Postman', icon: 'rocket' },
    { label: 'HTML5', icon: 'code' },
    { label: 'CSS3', icon: 'code' },
    { label: 'JavaScript', icon: 'code' },
    { label: 'Responsive UI Design', icon: 'phone' },
  ],
  [
    { label: 'Git', icon: 'git' },
    { label: 'GitHub', icon: 'github' },
    { label: 'VS Code', icon: 'code' },
    { label: 'Android Studio', icon: 'android' },
    { label: 'Play Store Deployment', icon: 'rocket' },
    { label: 'Debugging', icon: 'bug' },
    { label: 'Performance Optimization', icon: 'bolt' },
  ],
]

export const services = [
  {
    title: 'Cross-platform mobile app development (Android & iOS)',
    short: 'Mobile Apps',
    body: 'One Flutter + Dart codebase that runs natively on Android and iOS. I take apps from idea to a signed release build — screens, features, testing and a Play Store launch.',
    tags: ['Flutter', 'Dart', 'Android', 'iOS'],
  },
  {
    title: 'Custom Flutter UI, micro-interactions & responsive layouts',
    short: 'Flutter UI',
    body: 'Pixel-accurate interfaces built from reusable widgets, smooth transitions and layouts that adapt cleanly from small phones to tablets and the web.',
    tags: ['Responsive UI', 'Reusable Components', 'Animations'],
  },
  {
    title: 'Scalable app architecture & Riverpod state management',
    short: 'Architecture',
    body: 'Clean Architecture with modular features and Riverpod (Notifier, AsyncNotifier) so the app stays predictable, testable and easy to extend as it grows.',
    tags: ['Clean Architecture', 'Riverpod', 'Modular Code'],
  },
  {
    title: 'Real-time backend, Firebase & third-party API integrations',
    short: 'Backend & APIs',
    body: 'Firebase Authentication, Firestore, Realtime Database, FCM push notifications and Remote Config, plus REST APIs over Dio and Google Maps for live tracking.',
    tags: ['Firebase', 'REST / Dio', 'FCM', 'Google Maps'],
  },
  {
    title: 'Responsive websites, performance tuning & store launch',
    short: 'Web & Launch',
    body: 'Fast, mobile-friendly websites in HTML, CSS and JavaScript, app performance optimisation and debugging, and production deployment to the Google Play Store.',
    tags: ['HTML / CSS / JS', 'Performance', 'Play Store'],
  },
]

export type MockupKind = 'hrms' | 'website' | 'waylo'

export type PlayApp = { name: string; icon: string; href: string; downloads: string; shots: string[] }

const shots = (app: string, n: number, order?: number[]) =>
  (order ?? Array.from({ length: n }, (_, i) => i + 1)).map((i) => `/assets/apps/${app}-s${i}.webp`)

export const projects: {
  index: string
  category: string
  title: string
  subtitle: string
  description: string
  points: string[]
  tech: string[]
  links: { label: string; href: string }[]
  mockup: MockupKind
  apps?: PlayApp[]
}[] = [
  {
    index: '01',
    category: 'HR Tech · Live on Play Store',
    title: 'Getit HRMS',
    subtitle: 'HR management mobile app for Getit Media Solutions',
    description:
      'A Flutter HR Management app that moves day-to-day employee and HR operations onto the phone — built, deployed and published on the Google Play Store.',
    points: [
      'Employee management, attendance tracking, leave requests and permission management',
      'Payslip management, employee documents and push notifications',
    ],
    tech: ['Flutter', 'Dart', 'Firebase', 'FCM'],
    links: [{ label: 'View on Google Play', href: 'https://play.google.com/store/apps/details?id=com.getitmedia.getitmediasolutions' }],
    mockup: 'hrms',
    apps: [
      {
        name: 'Getit Media Solutions',
        icon: '/assets/apps/getit-icon.webp',
        href: 'https://play.google.com/store/apps/details?id=com.getitmedia.getitmediasolutions',
        downloads: '10+',
        shots: shots('getit', 6, [2, 3, 4, 6, 1]),
      },
    ],
  },
  {
    index: '02',
    category: 'Business Website',
    title: 'Buds and Blooms',
    subtitle: 'Responsive storefront for a baby-care & maternity brand',
    description:
      'A responsive business website that showcases baby care products, maternity wear, baby clothing, toys and newborn essentials — crafted to feel great on every screen.',
    points: [
      'Product categories, product showcases and brand sections',
      'Contact features and mobile-first responsive layouts',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    links: [{ label: 'Visit budsndblooms.com', href: 'https://budsndblooms.com/' }],
    mockup: 'website',
  },
  {
    index: '03',
    category: 'Smart Transportation · Live on Play Store',
    title: 'Waylo',
    subtitle: 'Smart transportation system — passenger app + staff app',
    description:
      'A Flutter transport platform shipped as two Play Store apps: Waylo for passengers to follow their bus live on Google Maps, and Waylo Resolve for the coordinators, drivers and helpers who run the routes.',
    points: [
      'Waylo — live bus tracking on Google Maps, route schedules, a digital Waylo Pass and geofenced stop alerts',
      'Waylo Resolve — passenger lookup, QR / vehicle-pass scanning, boarding status and real-time trip occupancy',
    ],
    tech: ['Flutter', 'Firebase', 'Google Maps', 'FCM'],
    links: [
      { label: 'Waylo on Google Play', href: 'https://play.google.com/store/apps/details?id=com.waylo.passenger' },
      { label: 'Waylo Resolve on Google Play', href: 'https://play.google.com/store/apps/details?id=com.waylo.resolve' },
    ],
    mockup: 'waylo',
    apps: [
      {
        name: 'Waylo',
        icon: '/assets/apps/waylo-icon.webp',
        href: 'https://play.google.com/store/apps/details?id=com.waylo.passenger',
        downloads: '50+',
        shots: shots('waylo', 5),
      },
      {
        name: 'Waylo Resolve',
        icon: '/assets/apps/resolve-icon.webp',
        href: 'https://play.google.com/store/apps/details?id=com.waylo.resolve',
        downloads: '10+',
        shots: shots('resolve', 5),
      },
    ],
  },
]
