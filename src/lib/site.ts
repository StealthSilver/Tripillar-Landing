import type { Heading, PagePath } from "./pages";

/** Site-wide content and the home page. What the inner pages say below their heroes is in pages.ts. */

export const contact = {
  email: "info@tripillar.org",
  phone: "+91 82778 58719",
  phoneHref: "tel:+918277858719",
  offices: [
    { name: "Corporate office", lines: ["#33, Sai Lotus, RR Nagar", "Bangalore 560098"] },
    { name: "Head office", lines: ["#4/259, Sutihara Ram, Parihar", "Sitamarhi, Bihar 843331"] },
  ],
};

/**
 * PLACEHOLDERS: tripillar.org links to no profiles, so these open each network's front page.
 * Replace every href with Tripillar's own profile address.
 */
export const social = [
  { name: "Email", icon: "email", href: `mailto:${contact.email}`, color: "#dd4527" },
  { name: "Instagram", icon: "instagram", href: "https://www.instagram.com/", color: "#d23c80" },
  { name: "Facebook", icon: "facebook", href: "https://www.facebook.com/", color: "#3b5998" },
  { name: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/", color: "#2f6fed" },
] as const;

export const LMS_URL = "https://tripillar.org/lms";

export type Scene =
  | "college"
  | "company"
  | "steps"
  | "briefcase"
  | "servers"
  | "phone"
  | "browser"
  | "factory"
  | "letter";

export type Service = {
  href: PagePath;
  /** Name in the navbar and footer */
  label: string;
  /** Browser tab and search result title */
  metaTitle: string;
  /** In two tones: lighter line, darker line */
  title: Heading;
  lead: string;
  /** Colour, heading and one line for its card on the home page */
  color: string;
  cardTitle: string;
  summary: string;
  scene: Scene;
  /** Heading above the last button on its page */
  cta: Heading;
};

export const training = {
  colleges: {
    href: "/training/colleges",
    label: "For colleges",
    metaTitle: "Institutional training programs for colleges",
    title: ["Get your students ready,", "then get them placed"],
    lead: "Institutional training programs for colleges that want to upskill their students and open real career opportunities for them.",
    summary: "Skill workshops, internships and campus placement drives for your students.",
    scene: "college",
    color: "#dd4527",
    cardTitle: "Students ready for placement",
    cta: ["Bring Tripillar", "to your campus"],
  },
  companies: {
    href: "/training/companies",
    label: "For companies",
    metaTitle: "Corporate training programs",
    title: ["Training shaped", "around your business"],
    lead: "Corporate training programs for professionals at every level of your organisation, in any industry.",
    summary: "Technical, leadership and sales training for teams at every level.",
    scene: "company",
    color: "#2f6fed",
    cardTitle: "Stronger teams",
    cta: ["Plan training", "for your team"],
  },
  professionals: {
    href: "/training/professionals",
    label: "For professionals",
    metaTitle: "Skill development program",
    title: ["Grow in the role you have,", "or prepare for the next"],
    lead: "A skill development program made of modules, so you can work on exactly what you need.",
    summary: "Skill-building modules for the role you have, or the one you want next.",
    scene: "steps",
    color: "#12927a",
    cardTitle: "A step up at work",
    cta: ["Start building", "your skills"],
  },
  jobSeekers: {
    href: "/training/job-seekers",
    label: "For job seekers",
    metaTitle: "Employment readiness training",
    title: ["Be ready for everything", "a recruiter tests"],
    lead: "Employment readiness training in the core skills recruiters look for, plus a specialist track for engineering or MBA students.",
    summary: "Aptitude, interviews and a specialist engineering or MBA track.",
    scene: "briefcase",
    color: "#7a4be0",
    cardTitle: "Ready for the interview",
    cta: ["Get ready for", "your next interview"],
  },
} satisfies Record<string, Service>;

export const software = {
  custom: {
    href: "/software/custom-software",
    label: "Custom software",
    metaTitle: "Custom software development",
    title: ["Software built", "for how you work"],
    lead: "From enterprise applications to solutions for one specific problem, designed around your business.",
    summary: "Enterprise systems, cloud, AI and connected devices.",
    scene: "servers",
    color: "#ea8a14",
    cardTitle: "Systems built for your business",
    cta: ["Tell us what", "you need built"],
  },
  applications: {
    href: "/software/applications",
    label: "Applications",
    metaTitle: "Mobile and web application development",
    title: ["Apps for every screen", "your customers use"],
    lead: "Mobile, web and enterprise applications, designed and developed around your goals.",
    summary: "iOS, Android and web apps, native or cross-platform.",
    scene: "phone",
    color: "#d23c80",
    cardTitle: "Apps for every device",
    cta: ["Talk to us", "about your app"],
  },
  websites: {
    href: "/software/websites",
    label: "Websites",
    metaTitle: "Website development",
    title: ["Websites that", "bring customers in"],
    lead: "Business websites and online stores, with the design and marketing to support them.",
    summary: "Business sites and online stores, with UI/UX design and marketing.",
    scene: "browser",
    color: "#1497c2",
    cardTitle: "Websites that win customers",
    cta: ["Start your", "new website"],
  },
} satisfies Record<string, Service>;

export const trainingList: Service[] = Object.values(training);
export const softwareList: Service[] = Object.values(software);

export const partnerColors = { college: "#dd4527", industry: "#2f6fed" };

export const nav: { label: string; color: string; items: { label: string; href: string; color: string }[] }[] = [
  { label: "Training", color: "#2f6fed", items: trainingList },
  { label: "Software", color: "#ec7a28", items: softwareList },
  {
    label: "Partners",
    color: "#12927a",
    items: [
      { label: "Industry", href: "/partners/industry", color: partnerColors.industry },
      { label: "College", href: "/partners/college", color: partnerColors.college },
    ],
  },
];

/** How many companies hire through Tripillar. They asked not to be named, so the site shows only the number, never names or logos. */
export const companies = 57;

/** The About section on the home page. */
/** One colour each, for its pill and cube. */
export type Subject = { name: string; color: string; text: string };

export const about = {
  intro:
    "Tripillar is an ITES company. We train students and teams in the technology employers hire for, and we build software for our clients.",
  subjects: [
    { name: "Data Science", color: "#2f6fed", text: "Using statistics and code to turn raw data into answers a business can act on." },
    { name: "Artificial Intelligence", color: "#7a4be0", text: "Building software that can understand language, recognise images and make decisions." },
    { name: "Java", color: "#dd4527", text: "The programming language behind many banking, business and Android applications." },
    { name: "Cloud Computing", color: "#1497c2", text: "Running applications and storing data on online servers instead of your own machines." },
    { name: "Data Analysis", color: "#12927a", text: "Cleaning, exploring and charting data to find out what it says and explain it clearly." },
    { name: "Machine Learning", color: "#d23c80", text: "Training computers to spot patterns in past data and predict what comes next." },
    { name: "Big Data", color: "#ea8a14", text: "Storing and processing data sets too large or too fast for an ordinary database." },
    { name: "SQL", color: "#8a5a2b", text: "The language used to store, search and update data in almost every business system." },
    { name: "Web Development", color: "#0f7fd6", text: "Building websites and web apps, from the page people see to the server behind it." },
    { name: "Cyber Security", color: "#c0264b", text: "Protecting systems, networks and data from attacks, and knowing what to do when one happens." },
    { name: "Software Testing", color: "#2e9e6b", text: "Checking that software works as it should, and finding faults before users do." },
    { name: "DevOps", color: "#f0641e", text: "Releasing software faster and more safely by automating builds, tests and launches." },
    { name: "Gen AI", color: "#5d6b82", text: "Using AI models that write text, code and images, and building tools with them." },
    { name: "Python", color: "#d3a106", text: "A readable, popular language for automation, web development, data and AI." },
    { name: "Data Structures", color: "#4453d4", text: "Organising data so programs run fast. A regular topic in coding interviews." },
    { name: "C++", color: "#a63fb8", text: "A fast language used to build games, operating systems and devices." },
    { name: "MERN Stack", color: "#0b9ca6", text: "Building complete web apps with MongoDB, Express, React and Node.js." },
    { name: "UI/UX Design", color: "#e25563", text: "Planning and designing apps and websites that are clear and easy to use." },
    { name: "Spring", color: "#68a02a", text: "The Java framework many companies use to build secure, reliable web services." },
  ] satisfies Subject[],
  placement:
    "We work with colleges to run exclusive campus placement drives, so students meet employers who have jobs to offer.",
  /** One per pillar in the hero. */
  steps: [
    { name: "Train", color: "#2f6fed", title: "Courses that keep up", text: "When companies change the tools they use, we change what we teach. Students learn what is used at work today." },
    { name: "Practice", color: "#ec7a28", title: "Practice in every session", text: "Students use each topic as they learn it, then put it to work in internships." },
    { name: "Get hired", color: "#12927a", title: "Interviews on campus", text: "Mock interviews prepare students for placement drives, where they meet companies that are hiring." },
  ],
  numbers: [
    { value: "20", label: "partner colleges" },
    { value: "8", label: "cities across 4 states" },
    { value: String(companies), label: "companies offering jobs and internships" },
    { value: "20+", label: "skill programs" },
  ],
};

/** Each college's emblem, cut from its logo, with the name on two lines. For the hero ticker, where full logos are too long to read. */
export const collegeEmblems = [
  { name: "Presidency", rest: "University", src: "/logos/emblems/presidency-university.webp", width: 92, height: 65 },
  { name: "JSSATE", rest: "Bengaluru", src: "/logos/emblems/jssate-bengaluru.webp", width: 152, height: 150 },
  { name: "Sai Vidya", rest: "Institute of Technology", src: "/logos/emblems/sai-vidya.webp", width: 117, height: 120 },
  { name: "Channabasaveshwara", rest: "Institute of Technology, Tumkur", src: "/logos/emblems/channabasaveshwara.webp", width: 245, height: 115 },
  { name: "New Horizon", rest: "College of Engineering", src: "/logos/emblems/new-horizon.webp", width: 118, height: 98 },
  { name: "O.P. Jindal", rest: "University", src: "/logos/emblems/op-jindal-university.webp", width: 151, height: 150 },
  { name: "Dayananda Sagar", rest: "College of Engineering", src: "/logos/emblems/dayananda-sagar.webp", width: 72, height: 72 },
  { name: "Bangalore", rest: "Technological Institute", src: "/logos/emblems/bangalore-technological-institute.webp", width: 133, height: 82 },
  { name: "Sapthagiri", rest: "College of Engineering", src: "/logos/emblems/sapthagiri-engineering.webp", width: 86, height: 57 },
  { name: "Bapuji", rest: "Institute of Engineering and Technology", src: "/logos/emblems/bapuji.webp", width: 135, height: 150 },
  { name: "Sir M. Visvesvaraya", rest: "Institute of Technology", src: "/logos/emblems/sir-m-visvesvaraya.webp", width: 89, height: 82 },
  { name: "Sapthagiri NPS", rest: "University", src: "/logos/emblems/sapthagiri-nps.webp", width: 91, height: 122 },
  { name: "RNS", rest: "Institute of Technology", src: "/logos/emblems/rns.webp", width: 101, height: 107 },
  { name: "Dr. Ambedkar", rest: "Institute of Technology", src: "/logos/emblems/dr-ambedkar.webp", width: 70, height: 74 },
];

/** Full logos for the Partners section, from public/logos/ticker. Sizes balance them to look equally large. */
export const collegeLogos = [
  { name: "Presidency University", src: "/logos/ticker/presidency-university.webp", width: 244, height: 41 },
  { name: "JSSATE Bengaluru", src: "/logos/ticker/jssate-bengaluru.webp", width: 158, height: 60 },
  { name: "Sai Vidya Institute of Technology", src: "/logos/ticker/sai-vidya.webp", width: 208, height: 48 },
  { name: "Channabasaveshwara Institute of Technology", src: "/logos/ticker/channabasaveshwara.webp", width: 300, height: 34 },
  { name: "New Horizon College of Engineering", src: "/logos/ticker/new-horizon.webp", width: 254, height: 39 },
  { name: "O.P. Jindal University", src: "/logos/ticker/op-jindal-university.webp", width: 125, height: 60 },
  { name: "Dayananda Sagar College of Engineering", src: "/logos/ticker/dayananda-sagar.webp", width: 245, height: 39 },
  { name: "Bangalore Technological Institute", src: "/logos/ticker/bangalore-technological-institute.webp", width: 304, height: 33 },
  { name: "Sapthagiri College of Engineering", src: "/logos/ticker/sapthagiri-engineering.webp", width: 57, height: 60 },
  { name: "Bapuji Institute of Engineering and Technology", src: "/logos/ticker/bapuji.webp", width: 54, height: 60 },
  { name: "Sir M. Visvesvaraya Institute of Technology", src: "/logos/ticker/sir-m-visvesvaraya.webp", width: 292, height: 33 },
  { name: "Sapthagiri NPS University", src: "/logos/ticker/sapthagiri-nps.webp", width: 200, height: 49 },
  { name: "RNS Institute of Technology", src: "/logos/ticker/rns.webp", width: 185, height: 52 },
  { name: "Dr. Ambedkar Institute of Technology", src: "/logos/ticker/dr-ambedkar.webp", width: 268, height: 36 },
];

export const testimonials = [
  {
    name: "Aryan Sharma",
    color: "#ec7a28",
    quote:
      "The placement training sessions conducted by Tripillar Solution were incredibly insightful and practical, providing us with the tools and knowledge needed to succeed in job interviews.",
  },
  {
    name: "Rohan Kapoor",
    color: "#2f6fed",
    quote:
      "The trainers were highly experienced and provided personalized guidance, which greatly enhanced my interview skills.",
  },
  {
    name: "Naina Singh",
    color: "#7a4be0",
    quote:
      "I appreciate the personalized attention given by Tripillar Solution trainers, who tailored their advice to suit individual strengths and areas for improvement.",
  },
  {
    name: "Suman Kumar",
    color: "#12927a",
    quote:
      "The placement training workshops were interactive and engaging, making the learning process enjoyable.",
  },
];
