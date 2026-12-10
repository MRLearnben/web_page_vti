export const SITE = {
  name: 'VTI Solutions',
  tagline: 'Skill & Career Development for College Students and Working Professionals',
  description:
    'Practical, mentor-led programs for UG/PG Arts & Science students, Engineering graduates, and Working Professionals. Build job-ready skills with guided capstones and placement support.',
  url: 'https://vtisolutions.in',
  phoneDisplay: '+91 84284 60424',
  phoneHref: 'tel:+918428460424',
  whatsappHref:
    'https://wa.me/918428460424?text=Hello%20VTI%20Solutions%2C%20I%20would%20like%20to%20know%20more%20about%20your%20programs.',
  linkedinHref: 'https://www.linkedin.com/company/vtisolutions/',
  email: 'admissions@vtisolutions.in',
};

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; description: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Programs', href: '/programs' },
  {
    label: 'Tracks',
    href: '/tracks/arts-and-science',
    children: [
      {
        label: 'Arts & Science (UG / PG)',
        description: 'No-coding-required tracks for B.Sc, B.Com, BBA, BA, M.Sc & MBA students.',
        href: '/tracks/arts-and-science',
      },
      {
        label: 'Engineering (B.E / B.Tech / M.Tech)',
        description: 'Full-Stack, Java, Cloud, AI capstones and technical placement prep.',
        href: '/tracks/engineering',
      },
      {
        label: 'Working Professionals',
        description: 'Weekend & evening live cohorts built for steady career growth.',
        href: '/tracks/working-professionals',
      },
      {
        label: 'For Colleges (MoUs & VAC)',
        description: 'Value-Added Courses, FDPs, and campus placement bootcamps.',
        href: '/for-colleges',
      },
    ],
  },
  { label: 'Outcomes', href: '/outcomes' },
  { label: 'Resources', href: '/resources' },
];

export const ABOUT_PILLARS = [
  {
    title: 'Stream-Inclusive Learning',
    description:
      'Whether you come from B.Com, B.Sc, BBA, Engineering, or an operations role, we start from clear first principles without assuming prior coding.',
  },
  {
    title: 'Calm, Structured Mentorship',
    description:
      'Small-batch sessions led by working practitioners who focus on conceptual clarity, patient Q&A, and practical debugging over rushed slides.',
  },
  {
    title: 'Proof Through Real Work',
    description:
      'Every learner builds 2–3 documented capstones—live dashboards, Spring Boot/MERN APIs, financial models, or UX case studies—ready for recruiter review.',
  },
  {
    title: 'Reliable Academic & Career Alignment',
    description:
      'Timings respect college semesters and 9-to-6 office schedules, pairing technical skills with ATS resumes, aptitude drills, and mock interviews.',
  },
];

export const SERVICES_OFFERINGS = [
  {
    tag: 'UG / PG Arts & Science',
    title: 'Career Starter & Foundation Cohorts',
    description:
      'Coding-optional programs in Applied Data Analytics, Accounting Tech & Financial Analytics, UI/UX Design, and Digital Growth tailored for non-CS students.',
    deliverables: ['Beginner-friendly progression', '2–3 portfolio projects', 'Interview & resume prep'],
    href: '/tracks/arts-and-science',
    cta: 'Explore Starter Tracks',
  },
  {
    tag: 'Engineering Students',
    title: 'Software, AI & Cloud Capstone Programs',
    description:
      'Production-focused training in MERN Full-Stack, Java Spring Boot, Python & Applied AI, and AWS DevOps designed to elevate final-year projects and tech interviews.',
    deliverables: ['Mentor Git & code reviews', 'Deployed API/cloud capstones', 'DSA & technical mocks'],
    href: '/tracks/engineering',
    cta: 'Explore Engineering Tracks',
  },
  {
    tag: 'Working Professionals',
    title: 'Weekend & Evening Upskilling Cohorts',
    description:
      'Sustainable 8–10 hour/week live cohorts with recordings and 1:1 mentor guidance for professionals transitioning into Data, Cloud, Full-Stack, or Product Design.',
    deliverables: ['Zero work-hour conflict', '1:1 portfolio calibration', 'Lateral transition coaching'],
    href: '/tracks/working-professionals',
    cta: 'Explore Pro Tracks',
  },
  {
    tag: 'Colleges & Universities',
    title: 'Value-Added Courses (VAC) & Campus MoUs',
    description:
      'NAAC/NBA-aligned semester-long skill modules and certification labs delivered on-campus or hybrid for Arts, Science, and Engineering departments.',
    deliverables: ['30–60 hr credit-ready syllabi', 'Department-level reporting', 'Verifiable certificates'],
    href: '/for-colleges',
    cta: 'View College Partnerships',
  },
  {
    tag: 'Campus Placements',
    title: 'Placement & Aptitude Readiness Bootcamps',
    description:
      'Structured pre-placement training across quantitative aptitude, logical reasoning, SQL/DSA screening tests, group discussions, and panel mock interviews.',
    deliverables: ['Weekly timed mock tests', 'ATS-ready 1-page resumes', 'Individual feedback scorecards'],
    href: '/programs/campus-placement-accelerator',
    cta: 'View Placement Accelerator',
  },
  {
    tag: 'Faculty & Custom Teams',
    title: 'Faculty Development (FDP) & Custom Workshops',
    description:
      'Hands-on workshops and upskilling sprints for college faculty and institutional teams covering Power BI, Cloud tooling, Spring Boot, and Applied AI.',
    deliverables: ['Practical lab handbooks', 'Live Q&A with practitioners', 'Custom topic scoping'],
    href: '/contact',
    cta: 'Request Custom Workshop',
  },
];

export const AUDIENCE_CARDS = [
  {
    id: 'arts-science',
    title: 'Arts & Science (UG / PG)',
    subtitle: 'B.Sc, B.Com, BBA, BA, M.Sc, M.Com, MBA',
    description:
      'Start without prior coding. Build job-ready skills in Data Analytics, Financial Tech, UI/UX, and Digital Growth.',
    href: '/tracks/arts-and-science',
    cta: 'Explore Starter Tracks',
  },
  {
    id: 'engineering',
    title: 'Engineering Students',
    subtitle: 'B.E, B.Tech, M.Tech, MCA',
    description:
      'Move beyond theory with MERN, Java Spring Boot, Cloud, and Applied AI capstones paired with DSA & interview prep.',
    href: '/tracks/engineering',
    cta: 'Explore Tech Tracks',
  },
  {
    id: 'working-pro',
    title: 'Working Professionals',
    subtitle: 'Career Switch & Role Upgrades',
    description:
      'Calm, structured weekend and evening live cohorts designed around your 9-to-6 work schedule.',
    href: '/tracks/working-professionals',
    cta: 'Explore Pro Tracks',
  },
] as const;

export const TRUST_METRICS = [
  { label: 'Focused Cohorts', value: 'Small-Batch', detail: 'Live mentorship & personal code/project reviews' },
  { label: 'Hands-On Capstones', value: '2–3 Projects', detail: 'Portfolio-ready deliverables in every track' },
  { label: 'Flexible Timings', value: 'Evening & Weekend', detail: 'Zero clash with college classes or office hours' },
  { label: 'Career Support', value: 'End-to-End', detail: 'Resume review, GitHub/LinkedIn & mock interviews' },
];

export const PEDAGOGY_STEPS = [
  {
    step: '01',
    title: 'Structured Foundations',
    description:
      'Every module starts from clear first principles—whether you are from a non-CS commerce background or an engineering stream.',
  },
  {
    step: '02',
    title: 'Guided Capstone Projects',
    description:
      'Apply concepts weekly on realistic datasets, business dashboards, or production web APIs reviewed by industry practitioners.',
  },
  {
    step: '03',
    title: 'Interview & Career Readiness',
    description:
      'Graduate with a verified certificate, documented portfolio, technical/HR mock interviews, and clear role-targeting guidance.',
  },
];

export const HOME_FAQS = [
  {
    question: 'I am from a B.Com, B.Sc, or BBA background. Can I join tech or analytics programs?',
    answer:
      'Yes. Tracks such as Applied Data Analytics & BI, Accounting Tech & Financial Analytics, UI/UX Product Design, and Digital Marketing start from fundamentals and require zero prior coding experience.',
  },
  {
    question: 'Will sessions clash with my college classes or office hours?',
    answer:
      'No. College student cohorts are scheduled in evening or weekend slots (or integrated into campus hours for partner colleges), while working-professional tracks run on weekends and evenings with session recordings provided.',
  },
  {
    question: 'What kind of certification and project proof do I receive?',
    answer:
      'Every graduate receives a verifiable VTI Solutions completion certificate along with 2–3 documented capstone projects hosted on GitHub, Figma, or live dashboards to present to recruiters.',
  },
  {
    question: 'How can I speak with a counselor or request a college MoU?',
    answer:
      'You can call or message us directly on WhatsApp at +91 84284 60424, submit the inquiry form on our Contact page, or connect with VTI Solutions on LinkedIn.',
  },
];
