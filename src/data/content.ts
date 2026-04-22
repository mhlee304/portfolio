export const personal = {
  name: 'Matthew Lee',
  title: 'Product Manager',
  bio: "Product Manager at Microsoft shipping AI developer tools and consumer experiences used by millions. CS from Brown. Harvard-backed founder. I care about craft.",
  email: 'mhlee304@gmail.com',
  linkedin: 'https://linkedin.com/in/mhlee304',
  github: 'https://github.com/mhlee304',
  phone: '(920) 840-4972',
}

export const experience = [
  { year: '2024 – Now', company: 'Microsoft', role: 'Product Manager', url: 'https://microsoft.com' },
  { year: '2023 – 2024', company: 'Dew', role: 'Co-Founder & CPO', url: 'https://dew-skin.com/' },
  { year: 'Summer 2023', company: 'Microsoft', role: 'Product Manager Intern', url: 'https://microsoft.com' },
  { year: 'Summer 2022', company: 'F. Schumacher', role: 'Software Engineer Intern', url: 'https://schumacher.com/' },
  { year: 'Fall 2020', company: 'Xaptum', role: 'Software Engineer Intern', url: 'https://xaptum.com' },
]

export type ProjectCategory = 'work' | 'school'

export type Project = {
  id: string
  company: string
  title: string
  subtitle: string
  label: string
  category: ProjectCategory
  color: string
  accent: string
  accentMid: string
  accentLight: string
  metrics: { value: string; label: string }[]
  tags: string[]
  description: string
  animationType: 'copilot' | 'far' | 'disclosure' | 'dew' | 'carian' | 'quickink' | 'xaptum' | 'yale' | 'spotify' | 'searchengine'
  href?: string              // internal route for case study page
  nda?: boolean              // show NDA badge on the card
  image?: string             // path to cover image (relative to /public)
  // New card format (optional — cards without these fall back to legacy layout)
  visualTitle?: string       // large white text overlaid on the image
  headline?: string          // project title below the image
  subheader?: string         // one-line description below title
  subheader2?: string        // company · date metadata
  tagsLeft?: string[]        // context/source tags (left-aligned)
  tagsRight?: string[]       // domain/skill tags (right-aligned)
}

export const workProjects: Project[] = [
  {
    id: 'copilot',
    company: 'Microsoft',
    title: 'Containment Copilot',
    href: '/projects/copilot',
    nda: true,
    image: '/project-images/coco-mockup.png',
    // image: '/project-images/containment copilot animation.mov',
    visualTitle: 'Containment Copilot',
    headline: 'Containment Copilot',
    subheader: 'Redefining how to ship code safely to Windows OS with AI',
    subheader2: 'Microsoft · Shipped Apr 2026',
    tagsRight: ['LLM', 'Developer Experience', 'Growth'],
    subtitle: 'AI developer tool · Microsoft · Shipped 2024',
    label: 'Scaled to ~95% of Windows devs',
    category: 'work',
    color: '#eff5ff',
    accent: '#1a6eff',
    accentMid: '#93bcff',
    accentLight: '#eff5ff',
    metrics: [],
    tags: ['AI', 'Developer Experience', 'Growth'],
    description: 'Redefining how developers safely ship code to millions of Windows devices through AI-powered containment systems.',
    animationType: 'copilot',
  },
  {
    id: 'far',
    company: 'Microsoft',
    title: 'Feature Acceptance Review',
    href: '/projects/far',
    nda: true,
    image: '/project-images/feature acceptance review.png',
    visualTitle: 'Feature Acceptance Review',
    headline: 'Feature Acceptance Review',
    subheader: 'Streamlining large-scale engineering alignment for Windows',
    subheader2: 'Microsoft · Shipped Mar 2026',
    subtitle: 'Internal platform · Microsoft · Shipped 2024',
    label: 'Supports 5,000+ developers',
    category: 'work',
    color: '#eef2ff',
    accent: '#3b6eff',
    accentMid: '#c7d4fd',
    accentLight: '#eef2ff',
    metrics: [],
    tags: ['Product Operations', 'Enterprise Systems', 'Cross-Functional'],
    description: 'Streamlining how large-scale engineering teams review, align on, and approve features before teams start product development.',
    animationType: 'far',
  },
  {
    id: 'disclosure',
    company: 'Microsoft',
    title: 'Disclosure Scanning',
    href: '/projects/disclosure',
    nda: true,
    image: '/project-images/disclosure scanning.png',
    visualTitle: 'Disclosure Scanning',
    headline: 'Disclosure Scanning',
    subheader: 'Preventing code leaks for high-impact Windows launches',
    subheader2: 'Microsoft · Shipped Nov 2024',
    subtitle: 'Security tooling · Microsoft · Shipped 2024',
    label: '25+ major features, zero leaks',
    category: 'work',
    color: '#fef3e2',
    accent: '#c4750a',
    accentMid: '#f5d49a',
    accentLight: '#fef3e2',
    metrics: [],
    tags: ['Security', 'Go-To-Market', 'Release Management'],
    description: 'Safeguarding product launches by preventing sensitive code leaks before release.',
    animationType: 'disclosure',
  },
  {
    id: 'dew',
    company: 'Dew',
    title: 'AI Skincare Platform',
    href: '/projects/dew',
    image: '/project-images/dew-skin.png',
    // image: '/project-images/dew animation.mov',
    visualTitle: 'Dew',
    headline: 'Dew',
    subheader: 'Converting skincare products into daily habits post-purchase',
    subheader2: 'Dew · Shipped Aug 2024',
    subtitle: 'Consumer startup · Harvard-backed · 2023–2024',
    label: '$10K Harvard HBS grant',
    category: 'work',
    color: '#fef0f3',
    accent: '#c4405a',
    accentMid: '#f5b8c4',
    accentLight: '#fef0f3',
    metrics: [],
    tags: ['Growth', 'Habit Formation', 'Consumer'],
    description: 'Reimagining post-purchase experiences to turn skincare products into daily habits.',
    animationType: 'dew',
  },
  {
    id: 'quickink',
    company: 'Microsoft',
    title: 'Quick Ink',
    href: '/projects/quickink',
    nda: true,
    image: '/project-images/quick ink.png',
    visualTitle: 'Quick Ink',
    headline: 'Quick Ink',
    subheader: 'Designing seamless pen-to-screen interactions on Surface Pen',
    subheader2: 'Microsoft · Shipped Aug 2023',
    subtitle: 'PM Intern project · Microsoft · Summer 2023',
    label: 'Shipped to Windows production',
    category: 'work',
    color: '#e0f7fa',
    accent: '#0284c7',
    accentMid: '#7dd3fc',
    accentLight: '#e0f7fa',
    metrics: [],
    tags: ['UX', 'Growth', 'Experimentation'],
    description: 'Designing frictionless pen-to-screen interactions with the Surface Pen to make digital writing feel instant.',
    animationType: 'quickink',
  },
  {
    id: 'xaptum',
    company: 'Xaptum',
    title: 'IoT HVAC Demo',
    href: '/projects/xaptum',
    image: '/project-images/xaptum.png',
    visualTitle: 'Xaptum HVAC Demo',
    headline: 'Xaptum HVAC Demo',
    subheader: 'Transforming Xaptum emulated demos into real IoT use cases',
    subheader2: 'Xaptum · Shipped Aug 2021',
    subtitle: 'SWE Intern · Xaptum · Fall 2020',
    label: 'Enterprise IoT demo platform',
    category: 'work',
    color: '#ecfdf5',
    accent: '#059669',
    accentMid: '#6ee7b7',
    accentLight: '#ecfdf5',
    metrics: [],
    tags: ['IoT', 'Edge Computing', 'Full-Stack'],
    description: "Integrating Xaptum's software into HVAC IoT systems to showcase real-world use cases to potential customers.",
    animationType: 'xaptum',
  },
]

export const schoolProjects: Project[] = [
  {
    id: 'carian',
    company: 'Brown University',
    title: 'Carian',
    subtitle: 'Med-tech startup · Brown Competition · 2020',
    label: '2nd place, Brown competition',
    category: 'school',
    color: '#e8f7f5',
    accent: '#1a8a7a',
    accentMid: '#9fd6cf',
    accentLight: '#e8f7f5',
    metrics: [
      { value: '2nd', label: 'Place — Brown Startup Competition' },
      { value: '100', label: 'Person pitch event' },
    ],
    tags: ['Med-tech', '0→1', 'Founder', 'User Research'],
    description: 'Co-founded Carian, a med-tech app solving pre/post-op surgical non-adherence. Led user research, MVP, and GTM — pitched in front of 100 people at Brown\'s startup competition and won 2nd place.',
    animationType: 'carian',
  },
  {
    id: 'yale',
    company: 'Brown University',
    title: 'Yale School of Art Redesign',
    subtitle: 'UI/UX Redesign · Course Project · Brown University',
    label: 'Notorious website, redesigned',
    category: 'school',
    color: '#fff7ed',
    accent: '#c2410c',
    accentMid: '#fdba74',
    accentLight: '#fff7ed',
    metrics: [
      { value: '40+', label: 'Screens designed' },
      { value: '12', label: 'User interviews' },
    ],
    tags: ['UI/UX', 'Figma', 'User Research', 'Redesign'],
    description: 'Redesigned the Yale School of Art website — infamous for its intentionally chaotic design — for a UI/UX class. Conducted user research and usability testing, then built a clean, modern design system preserving artistic identity while dramatically improving usability.',
    animationType: 'yale',
  },
  {
    id: 'spotify',
    company: 'Brown University',
    title: 'Spotify Genre Predictor',
    subtitle: 'Machine Learning · Course Project · Brown University',
    label: '87% classification accuracy',
    category: 'school',
    color: '#f0fdf4',
    accent: '#16a34a',
    accentMid: '#86efac',
    accentLight: '#f0fdf4',
    metrics: [
      { value: '87%', label: 'Classification accuracy' },
      { value: '50K+', label: 'Tracks trained on' },
      { value: '20+', label: 'Genres classified' },
    ],
    tags: ['Python', 'ML', 'scikit-learn', 'Spotify API'],
    description: 'Built a machine learning model to predict music genres from Spotify audio features — tempo, energy, valence, danceability. Trained on 50K+ tracks using Random Forest and Neural Networks, achieving 87% accuracy across 20+ genres.',
    animationType: 'spotify',
  },
  {
    id: 'searchengine',
    company: 'Brown University',
    title: 'Mini Search Engine',
    subtitle: 'Systems & Algorithms · Course Project · Brown University',
    label: "Mimicked Google's PageRank",
    category: 'school',
    color: '#fff4ee',
    accent: '#ff6b00',
    accentMid: '#ffb380',
    accentLight: '#fff4ee',
    metrics: [
      { value: '10K+', label: 'Pages indexed' },
      { value: '<50ms', label: 'Query response' },
      { value: 'PageRank', label: 'Ranking algorithm' },
    ],
    tags: ['Java', 'PageRank', 'TF-IDF', 'Algorithms'],
    description: 'Implemented a mini search engine from scratch — built a web crawler, TF-IDF document scorer, and graph-based PageRank algorithm. Indexed 10,000+ pages with sub-50ms query responses, mimicking Google\'s core ranking logic.',
    animationType: 'searchengine',
  },
]

