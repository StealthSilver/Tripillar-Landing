/** All landing-page content lives here so copy can change without touching layout. */

/** Inner pages still live on the current site. Set to "" once they move into this app. */
export const SITE = "https://tripillar.org";

export const contact = {
  email: "info@tripillar.org",
  phone: "+91 84970 47833",
  phoneHref: "tel:+918497047833",
  offices: [
    { name: "Corporate office", lines: ["#33, Sai Lotus, RR Nagar", "Bangalore 560098"] },
    { name: "Head office", lines: ["#4/259, Sutihara Ram, Parihar", "Sitamarhi, Bihar 843331"] },
  ],
};

export const nav = [
  { label: "Approach", href: "#approach" },
  { label: "Programs", href: "#programs" },
  { label: "Partners", href: "#partners" },
  { label: "Software", href: "#software" },
  { label: "LMS", href: `${SITE}/lms` },
];

export const pillars = [
  {
    title: "Next-gen technology",
    body: "Courses follow what the market is asking for, and change when it does.",
    detail: "Data science, business intelligence, Java, mobile apps, AI, machine learning, RPA, cloud computing, Hadoop and big data.",
  },
  {
    title: "Experiential learning",
    body: "Every session includes practical work, so learners leave having done it, not only heard about it.",
    detail: "Content is personalised, trainers assess as they go, and the schedule flexes around each group.",
  },
  {
    title: "Professional pathways",
    body: "We run exclusive campus placement drives with our academic partners, so training leads to relevant job opportunities.",
    detail: "Colleges strengthen their placement record. Students meet companies that are hiring.",
  },
];

export const journey = [
  { title: "Skill workshops", body: "Aptitude, communication and technical basics." },
  { title: "Internships", body: "Practical experience inside a company." },
  { title: "Career counselling", body: "Guidance on the roles that fit." },
  { title: "Mock interviews", body: "Practice rounds with honest feedback." },
  { title: "Certifications", body: "Industry credentials for the résumé." },
  { title: "Placement", body: "Campus drives with hiring companies." },
  { title: "Alumni support", body: "Help that continues after joining." },
];

export type Program = {
  id: string;
  audience: string;
  title: string;
  body: string;
  groups: { name?: string; items: (string | { name: string; note: string })[] }[];
  href: string;
};

export const programs: Program[] = [
  {
    id: "colleges",
    audience: "A college",
    title: "Institutional training",
    body: "Designed for colleges and other institutions that want to upskill their students and open real career opportunities for them.",
    groups: [
      {
        items: [
          { name: "Circle of Transformation", note: "The full route for students, from skill workshops to placement." },
          { name: "Career Advancement Program", note: "Training, mentorship and placement support combined." },
          { name: "Faculty Development Program", note: "Teaching skills and current technology for educators." },
        ],
      },
    ],
    href: `${SITE}/training/institutional-training-programs`,
  },
  {
    id: "companies",
    audience: "A company",
    title: "Corporate training",
    body: "Training shaped around your business, for professionals at every level of the organisation.",
    groups: [
      {
        items: [
          "Technical training",
          "Soft skills",
          "Sales and customer service",
          "Leadership development",
          "Compliance",
          "Professional development",
        ],
      },
    ],
    href: `${SITE}/training/corporate-training-programs`,
  },
  {
    id: "learners",
    audience: "A learner",
    title: "Skill development",
    body: "Modules for people who want to grow in the role they have, or prepare for the one they want next.",
    groups: [
      {
        items: [
          "Technical skills",
          "Soft skills",
          "Sales and customer service",
          "Leadership and management",
          "Entrepreneurship and innovation",
        ],
      },
    ],
    href: `${SITE}/training/skill-development-program`,
  },
  {
    id: "job-seekers",
    audience: "A job seeker",
    title: "Employment readiness",
    body: "Everything a recruiter tests for, plus a specialist track for engineering or MBA students.",
    groups: [
      { name: "Core", items: ["Quantitative aptitude", "Logical reasoning", "Verbal ability", "Soft skills"] },
      {
        name: "Engineering",
        items: ["C and C++", "Java full stack", "Python", "Data structures", "Embedded systems", "VLSI", "CATIA V5", "Engineering design"],
      },
      {
        name: "MBA",
        items: ["Social media marketing", "Stock markets and trading", "Mergers and acquisitions", "Hiring strategies", "Payroll management", "Affiliate marketing"],
      },
    ],
    href: `${SITE}/training/employment-readiness-training`,
  },
];

export const partners = [
  "Presidency University",
  "JSSATE Bengaluru",
  "Sai Vidya Institute of Technology",
  "New Horizon College of Engineering",
  "Dayananda Sagar College of Engineering",
  "Bangalore Technological Institute",
  "Sir M. Visvesvaraya Institute of Technology",
  "RNS Institute of Technology",
  "Bapuji Institute of Engineering and Technology",
  "Sapthagiri NPS University",
  "Sapthagiri College of Engineering",
  "Dr. Ambedkar Institute of Technology",
];

export const software = [
  {
    title: "Software development",
    body: "Custom and enterprise software, cloud, AI and machine learning, IoT and blockchain.",
    href: `${SITE}/other-services/software-development`,
  },
  {
    title: "Application development",
    body: "iOS, Android and cross-platform apps in React Native and Flutter, plus web applications.",
    href: `${SITE}/other-services/application-development`,
  },
  {
    title: "Website development",
    body: "Websites and online stores, with UI/UX design and digital marketing to support them.",
    href: `${SITE}/other-services/web-site-development`,
  },
];

export const testimonials = [
  {
    name: "Aryan Sharma",
    quote:
      "The placement training sessions conducted by Tripillar Solution were incredibly insightful and practical, providing us with the tools and knowledge needed to succeed in job interviews.",
  },
  {
    name: "Rohan Kapoor",
    quote:
      "The trainers were highly experienced and provided personalized guidance, which greatly enhanced my interview skills.",
  },
  {
    name: "Naina Singh",
    quote:
      "I appreciate the personalized attention given by Tripillar Solution trainers, who tailored their advice to suit individual strengths and areas for improvement.",
  },
  {
    name: "Suman Kumar",
    quote:
      "The placement training workshops were interactive and engaging, making the learning process enjoyable.",
  },
];
