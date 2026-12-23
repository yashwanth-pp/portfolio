import profilePhoto from '../assets/images/profile.jpeg';
import smartCampusImg from '../assets/images/project-smart-campus.svg';
import brainTumorImg from '../assets/images/project-brain-tumor.svg';
import trolleyImg from '../assets/images/project-trolley.jpg';
import timetableImg from '../assets/images/project-timetable.jpg';

export const PROFILE = {
  initials: 'YP',
  firstName: 'Yashwanth',
  lastInitial: 'P.',
  fullName: 'Yashwanth P',
  role: 'B.Tech CSE (AI & ML) student',
  university: 'Alliance University',
  locationShort: 'Bengaluru, IN',
  locationFull: 'Bengaluru, India',
  tagline: 'B.Tech CSE (AI & ML) · Bengaluru, India',
  bio: 'I study computer science at Alliance University, focusing on AI and machine learning. I like building practical tools, especially around everyday tasks like shopping and class scheduling.',
  photo: profilePhoto,
  resumeUrl: '/resume.html',
  personalEmail: 'ykshatriya39@gmail.com',
  universityEmail: 'yashwanthpBTECH23@ced.alliance.edu.in',
  phone: '+91 77950 73522',
  phoneHref: '+917795073522',
  linkedinUrl: 'https://www.linkedin.com/in/yashwanth-p-52652a291/',
  linkedinLabel: 'linkedin.com/in/yashwanth-p-52652a291',
  githubUrl: 'https://github.com/yashwanth-pp',
  githubLabel: 'github.com/yashwanth-pp',
};

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const ABOUT_STATS = [
  { value: '7.9', label: 'Current B.Tech CGPA' },
  { value: '91.6%', label: '12th Grade Score' },
  { value: '2', label: 'Academic Projects' },
  { value: '5', label: 'Certifications & Highlights' },
];

export const ABOUT_PRINCIPLES = [
  {
    icon: 'code',
    title: 'Programming',
    description: 'C, C++, and Python, with an emphasis on clear, readable code.',
  },
  {
    icon: 'layout',
    title: 'Web interfaces',
    description: 'Learning to build responsive layouts that work well on phones and desktops.',
  },
  {
    icon: 'sparkles',
    title: 'AI & machine learning',
    description: 'Studying the fundamentals and looking for practical ways to apply them.',
  },
  {
    icon: 'database',
    title: 'Data tools',
    description: 'Working with MySQL, Power BI, and Google Colab for data and analysis tasks.',
  },
];

export const SKILLS = [
  {
    icon: 'code',
    title: 'Programming',
    items: 'C, C++, Python',
  },
  {
    icon: 'layout',
    title: 'Web Development',
    items: 'HTML, CSS, JavaScript, React.js',
  },
  {
    icon: 'sparkle',
    title: 'UI Frameworks',
    items: 'Bootstrap, Material UI',
  },
  {
    icon: 'database',
    title: 'Database',
    items: 'MySQL',
  },
  {
    icon: 'chart',
    title: 'Data & BI',
    items: 'Power BI',
  },
  {
    icon: 'sparkle',
    title: 'Notebooks',
    items: 'Google Colab',
  },
  {
    icon: 'code',
    title: 'Developer Tools',
    items: 'VS Code, Git, GitHub',
  },
];

export const EDUCATION_ITEMS = [
  {
    badge: 'DEGREE',
    title: 'B.Tech in Computer Science and Engineering',
    institution: 'Alliance University',
    meta: 'AI & ML specialization · Anekal, Bengaluru',
    score: '7.9',
    scoreLabel: 'CGPA',
  },
  {
    badge: '2023',
    title: '12th Grade',
    institution: 'Sri Saraswati Vidhyanikethan PU College',
    meta: 'Dommasandra, Bengaluru',
    score: '91.6%',
    scoreLabel: 'SCORE',
  },
  {
    badge: '2021',
    title: '10th Grade',
    institution: 'KMR Central Public School',
    meta: 'Bengaluru',
    score: '84.96%',
    scoreLabel: 'SCORE',
  },
];

export const DEGREE_FOCUS = {
  label: 'DEGREE FOCUS',
  title: 'Artificial Intelligence & Machine Learning',
  description:
    'Specialization within the B.Tech Computer Science and Engineering program at Alliance University.',
};

export const CERTIFICATIONS = [
  {
    number: '01',
    title: 'Ordered Data Structures',
    category: 'Data structures',
  },
  {
    number: '02',
    title: 'Moralities of Everyday Life',
    category: 'Ethics',
  },
  {
    number: '03',
    title: 'C++ Object Basics',
    category: 'Programming',
  },
];

export const ACHIEVEMENTS = [
  {
    icon: 'award',
    title: 'Azure Fundamentals',
    meta: 'Microsoft certification · 2025',
  },
  {
    icon: 'briefcase',
    title: 'AI for Sustainability',
    meta: 'Internship completed',
  },
];

export const PROJECTS = [
  {
    id: 'smart-campus',
    label: 'PROJECT 01',
    status: 'Completed',
    title: 'Smart Campus – College Management System',
    description:
      'Developed during Infosys Training to manage college-related information and provide an organized interface for students and administrators.',
    image: smartCampusImg,
    imageAlt: 'Illustrative Smart Campus college management dashboard mockup, not a project screenshot',
    technologies: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Bootstrap', 'Material UI', 'MySQL', 'VS Code', 'Git', 'GitHub'],
  },
  {
    id: 'brain-tumor-detection',
    label: 'PROJECT 02',
    status: 'In Progress',
    title: 'Spatiotemporal 3D Feature Learning and Slice Sequencing for Brain Tumor Detection',
    description:
      'Developing an AI-based brain tumor detection system that analyzes MRI scan slices using 3D feature extraction and temporal sequence learning to understand spatial and inter-slice relationships.',
    image: brainTumorImg,
    imageAlt: 'Illustrative brain MRI slice analysis visualization with a highlighted region; not a diagnostic scan',
    technologies: ['Python', 'Deep Learning', '3D CNN', '3D Transformer', 'LSTM', 'GRU', 'ConvLSTM', 'MRI Image Processing'],
  },
  {
    id: 'smart-auto-billing-trolley',
    label: 'PROJECT 03',
    category: 'Academic project',
    title: 'Smart Auto-Billing Trolley',
    description:
      'A trolley prototype that scans products as they’re added and generates a bill, reducing the need to queue at checkout.',
    image: trolleyImg,
    imageAlt: '3D render of a smart stainless-steel shopping trolley under crimson lighting',
    focusAreas: ['Product scanning', 'Auto-billing', 'Prototyping'],
    problem:
      'Traditional retail checkout counters often create long queues during peak hours because every item must be unloaded and scanned manually at the end of shopping.',
    solution:
      'Designed an academic trolley prototype that tracks items as they are placed inside, automatically maintaining an itemized running bill to streamline checkout.',
    highlights: [
      'Real-time product scanning flow integrated into the shopping journey.',
      'Automatic bill calculation that reduces manual checkout delays.',
      'Focused on simple, everyday usability and rapid prototyping.',
    ],
  },
  {
    id: 'automated-timetable-generator',
    label: 'PROJECT 04',
    category: 'Academic project',
    title: 'Automated Timetable Generator',
    description:
      'Generates class timetables from subjects, teachers and room availability to reduce manual scheduling and avoid conflicts.',
    image: timetableImg,
    imageAlt: '3D render of a sleek black timetable schedule grid with glowing red active slots',
    focusAreas: ['Constraint scheduling', 'Automation', 'Room allocation'],
    problem:
      'Building academic timetables by hand across multiple subjects, faculty members, and classrooms is slow and prone to overlapping slots.',
    solution:
      'Built a scheduling generator that takes subject lists, teacher schedules, and room availability as inputs to produce balanced, conflict-free timetables automatically.',
    highlights: [
      'Constraint-aware slot assignment to prevent teacher and room clashes.',
      'Automates repetitive academic planning and simplifies revisions.',
      'Structured output designed for clear day-by-day readability.',
    ],
  },
];
