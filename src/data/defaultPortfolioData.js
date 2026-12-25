import javaLogo from '../assets/logos/java.svg'
import pythonLogo from '../assets/logos/python.svg'
import html5Logo from '../assets/logos/html5.svg'
import css3Logo from '../assets/logos/css3.svg'
import jsLogo from '../assets/logos/javascript.svg'
import reactLogo from '../assets/logos/react.svg'
import gitLogo from '../assets/logos/git.svg'
import githubLogo from '../assets/logos/github.svg'
import capcutLogo from '../assets/logos/capcut.svg'
import vnLogo from '../assets/logos/vn.jpg'
import photoshopLogo from '../assets/logos/photoshop.svg'
import premiereLogo from '../assets/logos/premiere.svg'

import cognifyzCert from '../assets/certificates/cognifyz-web-dev.jpg'
import saiketCert from '../assets/certificates/saiket-ml.jpg'
import csiPresidentCert from '../assets/certificates/csi-kare-president.jpg'

export const BUNDLED_ASSETS = {
  logos: {
    java: javaLogo,
    python: pythonLogo,
    html5: html5Logo,
    css3: css3Logo,
    javascript: jsLogo,
    react: reactLogo,
    git: gitLogo,
    github: githubLogo,
    capcut: capcutLogo,
    vn: vnLogo,
    photoshop: photoshopLogo,
    premiere: premiereLogo,
  },
  certificates: {
    cognifyz: cognifyzCert,
    saiket: saiketCert,
    csiPresident: csiPresidentCert,
  },
}

export const DEFAULT_APPEARANCE = {
  siteTitle: 'Cherukuri Kedhar Naidu — Software Developer & AI/ML Enthusiast',
  footerCopyright: '© 2026 Cherukuri Kedhar Naidu. All Rights Reserved.',
  colors: {
    warmBeige: '#F5F0E6',
    cream: '#FFF9F0',
    terracotta: '#C66A52',
    mutedRed: '#A8443F',
    burgundy: '#702F35',
    dustyRose: '#E8C9C3',
    charcoal: '#302B29',
    white: '#FFFFFF',
  },
}

export const DEFAULT_PROFILE = {
  fullName: 'Cherukuri Kedhar Naidu',
  firstName: 'Kedhar',
  lastName: 'Naidu',
  surnamePrefix: 'Cherukuri',
  monogram: 'CK',
  brandTitle: 'Kedhar Naidu',
  brandSubtitle: 'Portfolio',
  greeting: "HELLO, I'M",
  roles: ['Software Developer', 'AI & ML Enthusiast', 'Entrepreneur'],
  heroSummary:
    'B.Tech CSE (AI & ML), 3rd Year student at Kalasalingam Academy of Research and Education (CGPA 8.0) and CSI KARE President. Building purposeful software and exploring applied AI with a refined product and entrepreneurial mindset.',
  education: 'B.Tech CSE (AI & ML), 3rd Year',
  college: 'Kalasalingam Academy of Research and Education',
  collegeShort: 'KARE',
  cgpa: '8.0',
  leadership: 'CSI KARE President',
  profileImageUrl: '/profile.jpg?v=2',
  profileImagePath: 'public/profile.jpg',
}

export const DEFAULT_RESUME = {
  resumeUrl: '/resume.pdf',
  resumePath: 'public/resume.pdf',
  fileName: 'Cherukuri_Kedhar_Naidu_Resume.pdf',
  fileSize: 118216,
  updatedAt: '2026-12-25',
}

export const DEFAULT_CONTACT = {
  eyebrow: 'Get In Touch',
  headingLead: "Let's Work",
  headingAccent: 'Together',
  intro:
    "Have an idea, an opportunity, or a project in mind? I'd love to connect, exchange ideas, and explore how we can create something meaningful together.",
  email: 'kedharnaiduc@gmail.com',
  phone: '+91 9182270912',
  whatsappUrl: null,
  githubUrl: null,
  contactFormEndpoint: null,
  contactImageUrl: '/contact-photo.jpg?v=2',
}

export const DEFAULT_ABOUT = {
  eyebrow: 'About Me',
  headingLead: 'Building meaningful',
  headingAccent: 'solutions',
  headingTail: 'beyond code.',
  introParagraph1:
    "I'm Cherukuri Kedhar Naidu, a third-year B.Tech Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning at Kalasalingam Academy of Research and Education.",
  introParagraph2:
    "I'm an enthusiastic learner, aspiring software developer, and entrepreneur who enjoys exploring technology and turning innovative ideas into meaningful solutions.",
  pullQuote:
    "I believe technology is not just about writing code; it's about identifying real-world problems, thinking creatively, and building solutions that make a difference.",
  leadershipParagraph:
    'Beyond academics, I actively participate in leadership and technical community activities. As the President of CSI KARE, I take an active role in organizing technical events, coordinating teams, and encouraging students to explore innovation and technology.',
  closingParagraph:
    "I'm always eager to learn, collaborate with passionate people, take on new challenges, and grow both personally and professionally.",
  educationRows: [
    {
      label: 'Degree',
      value: 'B.Tech – Computer Science and Engineering (AI & ML)',
    },
    {
      label: 'Institution',
      value: 'Kalasalingam Academy of Research and Education',
    },
    {
      label: 'Academic Year',
      value: 'Third Year',
    },
  ],
  cgpaValue: '8.0',
  cgpaCaption: 'Cumulative Grade Point Average',
  leadershipTitle: 'President of CSI KARE',
  leadershipSummary:
    'Organizing technical events, coordinating teams, and encouraging students to explore innovation and technology.',
  journeyTitleLead: 'A little about my',
  journeyTitleAccent: 'journey',
  journeyPillars: [
    { id: 'curiosity', iconKey: 'compass', statement: 'Curiosity drives me.' },
    { id: 'challenges', iconKey: 'mountain', statement: 'Challenges motivate me.' },
    { id: 'innovation', iconKey: 'sparkles', statement: 'Innovation inspires me.' },
  ],
  goalStatement:
    'My goal is to become a skilled technology professional who builds meaningful solutions and creates a positive impact.',
}

export const DEFAULT_SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'kedhar-naidu-cherukuri',
    url: 'https://www.linkedin.com/in/kedhar-naidu-cherukuri-ab8222362',
    sort_order: 1,
    enabled: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    handle: '@kedharnaiduc65',
    url: 'https://github.com/kedharnaiduc65',
    sort_order: 2,
    enabled: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@kedhar_naidu_c',
    url: 'https://www.instagram.com/kedhar_naidu_c',
    sort_order: 3,
    enabled: true,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    handle: 'Kedhar Naidu',
    url: 'https://www.facebook.com/share/1Fnai8KV2Q/',
    sort_order: 4,
    enabled: true,
  },
  {
    id: 'x',
    label: 'X',
    handle: '@kedharnaid83690',
    url: 'https://x.com/kedharnaid83690',
    sort_order: 5,
    enabled: true,
  },
]

export const DEFAULT_SKILLS = [
  // Web Development
  { id: 'skill-html', kind: 'technical', category: 'Web Development', name: 'HTML', subtitle: '', icon_key: 'html5', logo_url: null, sort_order: 1 },
  { id: 'skill-css', kind: 'technical', category: 'Web Development', name: 'CSS', subtitle: '', icon_key: 'css3', logo_url: null, sort_order: 2 },
  { id: 'skill-js', kind: 'technical', category: 'Web Development', name: 'JavaScript', subtitle: '', icon_key: 'javascript', logo_url: null, sort_order: 3 },
  { id: 'skill-react', kind: 'technical', category: 'Web Development', name: 'React', subtitle: '', icon_key: 'react', logo_url: null, sort_order: 4 },
  // Programming
  { id: 'skill-java', kind: 'technical', category: 'Programming', name: 'Java', subtitle: '', icon_key: 'java', logo_url: null, sort_order: 5 },
  { id: 'skill-python', kind: 'technical', category: 'Programming', name: 'Python', subtitle: '', icon_key: 'python', logo_url: null, sort_order: 6 },
  // Core Technical Interests
  { id: 'skill-ai', kind: 'technical', category: 'Core Technical Interests', name: 'Artificial Intelligence', subtitle: '', icon_key: 'brain', logo_url: null, sort_order: 7 },
  { id: 'skill-ml', kind: 'technical', category: 'Core Technical Interests', name: 'Machine Learning', subtitle: '', icon_key: 'cpu', logo_url: null, sort_order: 8 },
  // Database
  { id: 'skill-sql', kind: 'technical', category: 'Database', name: 'SQL', subtitle: '', icon_key: 'database', logo_url: null, sort_order: 9 },
  // Tools
  { id: 'skill-git', kind: 'technical', category: 'Tools', name: 'Git', subtitle: '', icon_key: 'git', logo_url: null, sort_order: 10 },
  { id: 'skill-github', kind: 'technical', category: 'Tools', name: 'GitHub', subtitle: '', icon_key: 'github', logo_url: null, sort_order: 11 },
  // Creative Software Applications
  { id: 'app-capcut', kind: 'creative_app', category: 'Software', name: 'CapCut', subtitle: 'Video Editing', icon_key: 'capcut', logo_url: null, sort_order: 1 },
  { id: 'app-vn', kind: 'creative_app', category: 'Software', name: 'VN Video Editor', subtitle: 'Video Editing', icon_key: 'vn', logo_url: null, sort_order: 2 },
  { id: 'app-photoshop', kind: 'creative_app', category: 'Software', name: 'Adobe Photoshop', subtitle: 'Photo Editing and Graphic Design', icon_key: 'photoshop', logo_url: null, sort_order: 3 },
  { id: 'app-premiere', kind: 'creative_app', category: 'Software', name: 'Adobe Premiere Pro', subtitle: 'Professional Video Editing', icon_key: 'premiere', logo_url: null, sort_order: 4 },
  // Creative Strengths
  { id: 'str-writing', kind: 'creative_strength', category: 'Strengths', name: 'Content Writing', subtitle: '', icon_key: 'pen', logo_url: null, sort_order: 1 },
  { id: 'str-thinking', kind: 'creative_strength', category: 'Strengths', name: 'Creative Thinking', subtitle: '', icon_key: 'lightbulb', logo_url: null, sort_order: 2 },
  { id: 'str-social', kind: 'creative_strength', category: 'Strengths', name: 'Social Media Content Creation', subtitle: '', icon_key: 'megaphone', logo_url: null, sort_order: 3 },
  { id: 'str-storytelling', kind: 'creative_strength', category: 'Strengths', name: 'Video Storytelling', subtitle: '', icon_key: 'clapperboard', logo_url: null, sort_order: 4 },
  { id: 'str-photo', kind: 'creative_strength', category: 'Strengths', name: 'Photo Editing', subtitle: '', icon_key: 'image', logo_url: null, sort_order: 5 },
]

export const DEFAULT_PROJECTS = [
  {
    id: 'the-alerter',
    featured: true,
    eyebrow: 'Featured Project',
    title: 'THE ALERTER',
    subtitle: 'Offline-Capable Disaster Alert & Emergency Communication System',
    description:
      'A disaster management mobile application designed to help people receive emergency information and communicate during disasters, including situations where internet connectivity is unavailable.',
    features: [
      'Offline emergency communication using Bluetooth mesh networking concept.',
      'Device-to-device communication.',
      'Disaster alerts and location-based information.',
      'Weather and environmental monitoring concept.',
      'Disaster assistance chatbot concept.',
    ],
    technologies: ['Android', 'Kotlin', 'Flutter', 'Bluetooth Low Energy'],
    url: null,
    image_url: null,
    mockup_type: 'alerter',
    sort_order: 1,
  },
  {
    id: 'aware-et',
    featured: false,
    eyebrow: 'Social Impact & Awareness',
    title: 'AWARE ET',
    subtitle: 'Offline Social & Legal Awareness Application',
    description:
      'An offline-first awareness application designed to educate people about personal safety, cybercrime prevention, and legal rights.',
    features: [
      'Good touch and bad touch awareness.',
      'POCSO awareness.',
      'Cybercrime and online fraud awareness.',
      'Indian Constitution and legal awareness.',
      'Multilingual educational content.',
      'Interactive quizzes.',
    ],
    technologies: ['Web Technologies', 'Offline-First Design', 'Multilingual Content'],
    url: null,
    image_url: null,
    mockup_type: 'aware-et',
    sort_order: 2,
  },
  {
    id: 'agrivision-csp',
    featured: false,
    eyebrow: 'AgriTech & Analytics',
    title: 'AgriVision CSP',
    subtitle: 'Smart Agriculture & Crop Market Intelligence Platform',
    description:
      'An agriculture-focused platform concept designed to help farmers access crop market information, understand historical price trends, and make informed agricultural decisions.',
    features: [
      'Crop market price information.',
      'State, district, mandal, and village-level market exploration.',
      'Historical crop price analysis.',
      'Profit estimation and prediction concepts.',
      'Agriculture analytics dashboard.',
    ],
    technologies: [
      'Web Development',
      'Database Management',
      'Data Analytics',
      'AI/ML Concepts',
    ],
    url: null,
    image_url: null,
    mockup_type: 'agrivision',
    sort_order: 3,
  },
]

export const DEFAULT_EXPERIENCES = [
  {
    id: 'csi-kare-president',
    category: 'Leadership Appointment',
    title: 'President',
    organization: 'CSI KARE Student Branch',
    sub_organization: 'Computer Society of India • Kalasalingam Academy of Research and Education',
    period: 'Academic Year 2026–2027',
    issued_date: 'Appointed 23 July 2026',
    reference_label: 'Ref No.',
    reference_value: 'CSI-KARE-ORD-2026-0861',
    signatory: 'Dr. P. Pandiselvam, Faculty Incharge',
    description:
      'Appointed as President of the Computer Society of India (CSI) Student Branch at Kalasalingam Academy of Research and Education based on active performance and contributions to branch activities. Responsible for coordinating technical events, student workshops, and supporting branch initiatives and leadership activities.',
    highlights: ['Leadership', 'Technical Events', 'Student Workshops', 'Branch Initiatives'],
    image_url: csiPresidentCert,
    image_alt:
      'Official Appointment Order appointing Cherukuri Kedhar Naidu as President of CSI KARE Student Branch for academic year 2026-2027',
    is_leadership: true,
    sort_order: 1,
  },
  {
    id: 'saiket-ml-intern',
    category: 'Internship Completion Certificate',
    title: 'Machine Learning Intern',
    organization: 'SaiKet Systems',
    sub_organization: 'Innovate. Elevate. Excel.',
    period: '19 Jul 2026 – 19 Aug 2026 (1 Month)',
    issued_date: 'Issued 19 August 2026',
    reference_label: 'Intern ID',
    reference_value: 'SKS/A2/C147542',
    signatory: null,
    description:
      'Completed a one-month Machine Learning Internship with SaiKet Systems. The completion certificate recognizes dedication, sincerity, a strong desire to learn, Machine Learning skills, effective communication abilities, and attention to detail while approaching assignments and challenges with enthusiasm.',
    highlights: ['Machine Learning', 'Communication', 'Attention to Detail'],
    image_url: saiketCert,
    image_alt:
      'SaiKet Systems Internship Completion Certificate for Cherukuri Kedhar Naidu as Machine Learning Intern from 19/07/2026 to 19/08/2026',
    is_leadership: false,
    sort_order: 2,
  },
  {
    id: 'cognifyz-web-intern',
    category: 'Internship Completion Certificate',
    title: 'Web Development Intern',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    sub_organization: 'Where Data Meets Intelligence',
    period: '27 Jun 2026 – 27 Jul 2026 (1 Month)',
    issued_date: 'Issued 30 July 2026',
    reference_label: 'Intern ID',
    reference_value: 'CTI/A1/C384377',
    signatory: null,
    description:
      'Completed a one-month Web Development Internship with Cognifyz IT Solutions Pvt. Ltd. The completion certificate recognizes dedication, sincerity, a strong desire to learn, coordination skills, effective communication abilities, and attention to detail while working on assignments in Web Development.',
    highlights: ['Web Development', 'Coordination', 'Communication', 'Attention to Detail'],
    image_url: cognifyzCert,
    image_alt:
      'Cognifyz IT Solutions Internship Completion Certificate for Cherukuri Kedhar Naidu as Web Development Intern from 27/06/2026 to 27/07/2026',
    is_leadership: false,
    sort_order: 3,
  },
]

export const DEFAULT_ACHIEVEMENTS = [
  {
    id: 'awards-placeholder',
    category: 'awards',
    is_placeholder: true,
    badge: 'Pending Details',
    title: 'Awards & Recognition',
    organization: '',
    date: null,
    meta: null,
    description:
      'No award certificates, ranks, or prizes have been provided yet. Share your actual award titles, dates, organizations, and photographs to display them here.',
    placeholder_hint: 'Upload award photograph or certificate',
    image_url: null,
    image_alt: '',
    sort_order: 1,
  },
  {
    id: 'create-x-hackathon',
    category: 'hackathons',
    is_placeholder: false,
    badge: 'Technical Community Involvement',
    title: 'CREATE X Hackathon',
    organization: 'Technical Event Involvement',
    date: null,
    meta: null,
    description:
      'Active technical community involvement associated with the CREATE X Hackathon.',
    placeholder_hint: '',
    image_url: null,
    image_alt: '',
    sort_order: 2,
  },
  {
    id: 'web-x-hackathon',
    category: 'hackathons',
    is_placeholder: false,
    badge: 'Technical Community Involvement',
    title: 'WEB X Hackathon',
    organization: 'Technical Event Involvement',
    date: null,
    meta: null,
    description:
      'Active technical community involvement associated with the WEB X Hackathon.',
    placeholder_hint: '',
    image_url: null,
    image_alt: '',
    sort_order: 3,
  },
  {
    id: 'csi-kare-president-achievement',
    category: 'leadership',
    is_placeholder: false,
    badge: 'Official Appointment',
    title: 'President — CSI KARE Student Branch',
    organization: 'Computer Society of India • Kalasalingam Academy of Research and Education',
    date: 'Academic Year 2026–2027 • Appointed 23 July 2026',
    meta: 'Ref No.: CSI-KARE-ORD-2026-0861',
    description:
      'Officially appointed to coordinate the CSI Student Branch at KARE based on active performance and contributions, overseeing technical events, student workshops, and branch initiatives.',
    placeholder_hint: '',
    image_url: csiPresidentCert,
    image_alt:
      'Official Appointment Order appointing Cherukuri Kedhar Naidu as President of CSI KARE Student Branch for academic year 2026-2027',
    sort_order: 4,
  },
  {
    id: 'student-community-coordination',
    category: 'leadership',
    is_placeholder: false,
    badge: 'Community Activity',
    title: 'Student Technical Community & Event Coordination',
    organization: 'Kalasalingam Academy of Research and Education',
    date: null,
    meta: null,
    description:
      'Active involvement in student technical community activities, coordinating teams, and supporting campus technical events.',
    placeholder_hint: '',
    image_url: null,
    image_alt: '',
    sort_order: 5,
  },
  {
    id: 'saiket-cert-milestone',
    category: 'certifications',
    is_placeholder: false,
    badge: 'Completion Certificate',
    title: 'Machine Learning Internship Certificate',
    organization: 'SaiKet Systems',
    date: '19 Jul 2026 – 19 Aug 2026 • Issued 19 August 2026',
    meta: 'Intern ID: SKS/A2/C147542',
    description:
      'Verified internship completion certificate awarded by SaiKet Systems for completing a one-month internship as a Machine Learning Intern.',
    placeholder_hint: '',
    image_url: saiketCert,
    image_alt:
      'SaiKet Systems Internship Completion Certificate for Cherukuri Kedhar Naidu as Machine Learning Intern',
    sort_order: 6,
  },
  {
    id: 'cognifyz-cert-milestone',
    category: 'certifications',
    is_placeholder: false,
    badge: 'Completion Certificate',
    title: 'Web Development Internship Certificate',
    organization: 'Cognifyz IT Solutions Pvt. Ltd.',
    date: '27 Jun 2026 – 27 Jul 2026 • Issued 30 July 2026',
    meta: 'Intern ID: CTI/A1/C384377',
    description:
      'Verified internship completion certificate awarded by Cognifyz IT Solutions Pvt. Ltd. for completing a one-month internship as a Web Development Intern.',
    placeholder_hint: '',
    image_url: cognifyzCert,
    image_alt:
      'Cognifyz IT Solutions Internship Completion Certificate for Cherukuri Kedhar Naidu as Web Development Intern',
    sort_order: 7,
  },
]
