/**
 * What each inner page says below its hero, section by section.
 * Kept apart from site.ts because the navbar loads that file in the browser.
 */

/** A heading in two tones: the first line is lighter, the second is darker. */
export type Heading = readonly [soft: string, strong: string];

export type Item = { name: string; text: string; points?: string[] };

type Intro = { title: Heading; intro?: string };

export type Section =
  /** Cards at the ends of the lines. */
  | ({ kind: "cards"; columns: 2 | 3 | 4; items: Item[] } & Intro)
  /** Numbered steps on alternating sides of the centre line. */
  | ({ kind: "journey"; items: Item[] } & Intro)
  /** Exactly three cards with towers one, two and three blocks high. */
  | ({ kind: "towers"; items: (Item & { label: string })[] } & Intro)
  /** Large cards, each holding a group of smaller ones. */
  | ({ kind: "groups"; groups: { name: string; text: string; items: Item[] }[] } & Intro)
  /** The subject pills from the home page. */
  | ({ kind: "subjects" } & Intro)
  /** College logos, with the partner numbers underneath. */
  | ({ kind: "colleges" } & Intro)
  /** How many companies there are, as a tower of cubes that builds itself. */
  | ({ kind: "companies" } & Intro)
  | { kind: "testimonials" }
  | { kind: "faq"; items: { question: string; answer: string }[] };

const softwareSteps = (first: string, last: string): Item[] => [
  { name: "Understand", text: first },
  { name: "Plan", text: "We agree what to build first, what can wait, and how each part should work." },
  { name: "Design", text: "You see the main screens before they are built, while changes are still quick to make." },
  { name: "Build and test", text: "We build in stages and test each one, so you can try working software along the way." },
  { name: "Launch", text: last },
];

export const pages = {
  "/training/colleges": [
    {
      kind: "journey",
      title: ["The Circle of", "Transformation"],
      intro: "One route from the classroom to a career. Each step builds on the one before it, and our support continues after a student joins.",
      items: [
        { name: "Skill workshops", text: "Students build the basics recruiters test first: aptitude, communication and core technical skills." },
        { name: "Internships", text: "They use those skills inside a company, and learn how a real workplace runs." },
        { name: "Career counselling", text: "We help each student compare roles and choose a direction that suits their strengths." },
        { name: "Mock interviews", text: "Practice rounds show students what to expect. Honest feedback shows them what to fix." },
        { name: "Certifications", text: "Industry certifications give recruiters clear proof of what a student can do." },
        { name: "Placement", text: "Campus drives bring hiring companies to your college to meet prepared students." },
        { name: "Alumni support", text: "We stay in touch after the first job starts, with guidance for what comes next." },
      ],
    },
    {
      kind: "groups",
      title: ["Two programs,", "for students and staff"],
      intro: "Run either one alone, or both together.",
      groups: [
        {
          name: "Career Advancement Program",
          text: "Training, mentorship and placement support for your students",
          items: [
            { name: "Skills workshops", text: "Technical and workplace skills, practiced in every session." },
            { name: "Career coaching", text: "Personal guidance on goals, strengths and next steps." },
            { name: "Learning resources", text: "Material students can use to keep improving between sessions." },
            { name: "Interviews and résumés", text: "Mock interviews, and a careful review of every résumé." },
            { name: "Networking", text: "Chances to meet people who already work in the field." },
            { name: "Placement and referrals", text: "Help finding openings, and referrals to suitable jobs." },
          ],
        },
        {
          name: "Faculty Development Program",
          text: "Stronger teaching and current technology for your educators",
          items: [
            { name: "Training modules", text: "Structured sessions on teaching skills and subject knowledge." },
            { name: "Curriculum design", text: "Courses planned around what students will need at work." },
            { name: "Technology workshops", text: "Practical ways to use current tools in the classroom." },
            { name: "Teaching seminars", text: "New methods that keep a class involved and thinking." },
            { name: "Peer mentoring", text: "Time for teachers to share what works and learn from each other." },
            { name: "Ongoing support", text: "Resources and help that continue after the sessions end." },
          ],
        },
      ],
    },
    {
      kind: "subjects",
      title: ["Choose the subjects", "your students need"],
      intro: "From programming basics to Gen AI. Select a subject to see what it covers.",
    },
    {
      kind: "towers",
      title: ["Training that", "adapts to your campus"],
      items: [
        { label: "Personal", name: "Planned for your students", text: "Content and teaching methods follow your students’ course, year and current level." },
        { label: "Practical", name: "Learned by doing", text: "Sessions are interactive, and students use each topic as they learn it." },
        { label: "Measured", name: "Checked as we go", text: "Regular assessment shows who needs more help, so the training can change in time." },
      ],
    },
    {
      kind: "faq",
      items: [
        { question: "Which students are the programs for?", answer: "Engineering and MBA students both have their own specialist subjects. Aptitude, reasoning, verbal and soft skills suit students on any course." },
        { question: "Can we choose only some of the steps?", answer: "Yes. Tell us what your college already does well and where students need help, and we will suggest a program around that." },
        { question: "Do you train teachers as well?", answer: "Yes. The Faculty Development Program covers teaching methods, curriculum design and classroom technology." },
        { question: "How do we get started?", answer: "Send us your courses, the number of students and when you would like to begin. We will reply with a suggested program." },
      ],
    },
  ],

  "/training/companies": [
    {
      kind: "cards",
      columns: 3,
      title: ["Six areas", "to train your team in"],
      intro: "Choose one, or combine several into a single program.",
      items: [
        { name: "Technical training", text: "The tools and technologies your team works with every day.", points: ["Programming and web development", "Data, AI and machine learning", "Cloud, DevOps and security"] },
        { name: "Soft skills", text: "The habits that help people work well together.", points: ["Clear communication", "Teamwork", "Time management"] },
        { name: "Sales and customer service", text: "Better conversations before and after the sale.", points: ["Understanding what customers need", "Handling questions and objections", "Keeping customers happy"] },
        { name: "Leadership development", text: "For new managers and experienced ones.", points: ["Leading and motivating a team", "Giving useful feedback", "Making sound decisions"] },
        { name: "Compliance", text: "The rules and standards your work has to meet.", points: ["Company policies", "Industry requirements", "Safe, responsible practice"] },
        { name: "Professional development", text: "Growth for people in the roles they have now.", points: ["Presenting with confidence", "Solving problems", "Planning a career path"] },
      ],
    },
    {
      kind: "journey",
      title: ["How a program", "takes shape"],
      intro: "You know your business. We turn what it needs into a training plan.",
      items: [
        { name: "Share your goals", text: "Tell us what your team does, what should improve and who needs training." },
        { name: "Agree the plan", text: "We suggest topics, level and format, and change them until they fit your business." },
        { name: "Train the team", text: "Sessions are interactive and use examples close to the work your people do." },
        { name: "Review and adjust", text: "We assess progress along the way, and update the content when your needs or tools change." },
      ],
    },
    {
      kind: "towers",
      title: ["For people", "at every level"],
      items: [
        { label: "New joiners", name: "A confident start", text: "Technical basics and workplace skills that help new people contribute sooner." },
        { label: "Teams", name: "Current skills", text: "Hands-on training when your tools, technology or ways of working change." },
        { label: "Managers", name: "Better leadership", text: "Practical help with leading people, running projects and making decisions." },
      ],
    },
    {
      kind: "subjects",
      title: ["Technology your team", "can learn with us"],
      intro: "Select a subject to see what it covers.",
    },
    {
      kind: "faq",
      items: [
        { question: "Can training be tailored to our industry?", answer: "Yes. We plan the content around your business, your tools and the level of the people attending." },
        { question: "Can we combine several areas?", answer: "Yes. A program can mix areas, for example technical training with communication skills." },
        { question: "How long does a program take, and what does it cost?", answer: "Both depend on the topics and the number of people. Send us those details and we will reply with a plan for you to review." },
        { question: "Can you also help us hire?", answer: "Yes. As an industry partner you can meet trained students at campus placement drives, or offer internships." },
      ],
    },
  ],

  "/training/professionals": [
    {
      kind: "cards",
      columns: 3,
      title: ["Five modules,", "one at a time or together"],
      intro: "Start with the skill that will help you most right now.",
      items: [
        { name: "Technical skills", text: "Current tools and technologies, learned by using them.", points: ["Programming and databases", "Data analysis and AI", "Cloud and DevOps"] },
        { name: "Soft skills", text: "Say what you mean, and work well with other people.", points: ["Clear writing and speaking", "Confident presentations", "Working in a team"] },
        { name: "Sales and customer service", text: "Understand customers and help them decide.", points: ["Asking the right questions", "Explaining value simply", "Handling difficult conversations"] },
        { name: "Leadership and management", text: "Lead people, projects and decisions.", points: ["Setting clear goals", "Delegating and giving feedback", "Keeping a project on track"] },
        { name: "Entrepreneurship and innovation", text: "Turn an idea into something that works.", points: ["Testing an idea early", "Planning a business", "Finding better ways to work"] },
      ],
    },
    {
      kind: "towers",
      title: ["Every session", "includes practical work"],
      intro: "You leave having done it, as well as having heard about it.",
      items: [
        { label: "Learn", name: "Understand the idea", text: "A trainer explains the topic with examples you will recognise from work." },
        { label: "Practice", name: "Try it yourself", text: "You work through realistic exercises and ask questions as they come up." },
        { label: "Improve", name: "Get feedback", text: "You find out what went well and what to work on next." },
      ],
    },
    {
      kind: "subjects",
      title: ["Pick a technology", "to get better at"],
      intro: "Select a subject to see what it covers.",
    },
    {
      kind: "groups",
      title: ["Good reasons", "to start now"],
      groups: [
        {
          name: "Who it helps",
          text: "People who want to move forward at work",
          items: [
            { name: "Aiming for a promotion", text: "Build the leadership and communication skills a bigger role needs." },
            { name: "Changing direction", text: "Learn the basics of a new field before you make the move." },
            { name: "Keeping up", text: "Get comfortable with the tools your industry is starting to use." },
            { name: "Leading for the first time", text: "Learn how to guide a team that used to be your colleagues." },
            { name: "Working with customers", text: "Handle sales and service conversations with more confidence." },
            { name: "Starting something", text: "Test a business idea and plan how to make it work." },
          ],
        },
      ],
    },
    {
      kind: "faq",
      items: [
        { question: "Do I have to take every module?", answer: "No. Take only the ones you need. Each module works by itself." },
        { question: "Which module should I start with?", answer: "Tell us about your current role and where you would like to be. We will suggest a starting point." },
        { question: "I am still looking for my first job. Is this for me?", answer: "Employment readiness training will suit you better. It covers aptitude, interviews and specialist subjects for engineering and MBA students." },
        { question: "Can my company arrange this for a group?", answer: "Yes. Our corporate training programs cover the same skills, planned around your company." },
      ],
    },
  ],

  "/training/job-seekers": [
    {
      kind: "cards",
      columns: 3,
      title: ["Five core skills", "for any role"],
      intro: "Useful in any hiring round, whatever job you are applying for.",
      items: [
        { name: "Quantitative aptitude", text: "Solve number problems quickly and correctly.", points: ["Percentages, ratios and averages", "Time, speed and work", "Reading charts and tables"] },
        { name: "Logical reasoning", text: "Spot the pattern and explain why it holds.", points: ["Series and arrangements", "Puzzles", "Drawing conclusions"] },
        { name: "Verbal ability", text: "Read, write and understand English with ease.", points: ["Grammar and vocabulary", "Reading comprehension", "Clear sentences"] },
        { name: "Soft skills", text: "Come across well in a group and face to face.", points: ["Introducing yourself", "Group discussions", "Body language"] },
        { name: "Technical training", text: "Know your subject well enough to explain it.", points: ["Core concepts", "Hands-on practice", "Common interview questions"] },
      ],
    },
    {
      kind: "groups",
      title: ["Then choose", "a specialist track"],
      intro: "Go deeper into the subjects that match your degree.",
      groups: [
        {
          name: "Engineering track",
          text: "Eight subjects for engineering students",
          items: [
            { name: "C and C++", text: "Programming basics used in systems and devices." },
            { name: "Java full stack", text: "Complete web applications, from page to server." },
            { name: "Python", text: "Automation, data and web development." },
            { name: "Data structures", text: "A regular topic in coding interviews." },
            { name: "Embedded systems", text: "Software that runs inside machines and devices." },
            { name: "VLSI", text: "How integrated circuits are designed." },
            { name: "CATIA V5", text: "3D modelling for mechanical parts and products." },
            { name: "Engineering design", text: "From a requirement to a design that can be made." },
          ],
        },
        {
          name: "MBA track",
          text: "Six subjects for MBA students",
          items: [
            { name: "Social media marketing", text: "Planning, running and measuring campaigns." },
            { name: "Stock markets and trading", text: "How markets work and how trades are made." },
            { name: "Mergers and acquisitions", text: "Why companies combine, and how deals are valued." },
            { name: "Hiring strategies for HR", text: "Finding, assessing and choosing the right people." },
            { name: "Payroll management", text: "Salaries, deductions and accurate records." },
            { name: "Affiliate marketing", text: "Selling through partners who earn a commission." },
          ],
        },
      ],
    },
    {
      kind: "towers",
      title: ["From first lesson", "to interview day"],
      items: [
        { label: "Prepare", name: "Build the basics", text: "Workshops cover the core skills, then the specialist subjects you choose." },
        { label: "Rehearse", name: "Practice the interview", text: "Mock interviews feel like the real thing, so the real one feels familiar." },
        { label: "Refine", name: "Use the feedback", text: "Trainers show you what to improve in your answers and your résumé." },
      ],
    },
    { kind: "testimonials" },
    {
      kind: "faq",
      items: [
        { question: "I am not studying engineering or an MBA. Can I still join?", answer: "The five core skills are useful for any role. Tell us what you are studying and the jobs you are interested in, and we will suggest what fits." },
        { question: "Will I get practice interviews?", answer: "Yes. Mock interviews with feedback are an important part of how we prepare people for placement." },
        { question: "Which technical subject should I choose?", answer: "Start from the jobs you want and the skills they list. If you are unsure, write to us and we will help you choose." },
        { question: "Can my college arrange this for a whole batch?", answer: "Yes. Ask your placement office to contact us, or see our training for colleges." },
      ],
    },
  ],

  "/software/custom-software": [
    {
      kind: "cards",
      columns: 3,
      title: ["Systems we", "design and build"],
      intro: "From a company-wide platform to a tool that fixes one specific problem.",
      items: [
        { name: "Enterprise applications", text: "Tailored software that streamlines daily operations.", points: ["Internal tools and portals", "Workflows and approvals", "Reports and dashboards"] },
        { name: "Cloud solutions", text: "Scalable, secure systems that keep running costs in check.", points: ["Moving to the cloud", "Systems that grow with demand", "Secure storage and access"] },
        { name: "AI and machine learning", text: "Automate repetitive tasks and learn from your data.", points: ["Predictions from past data", "Document and text processing", "Smarter search"] },
        { name: "Internet of Things", text: "Connect devices and act on data as it arrives.", points: ["Device monitoring", "Live alerts", "Usage and sensor data"] },
        { name: "Blockchain", text: "Transparent, secure records for transactions and data.", points: ["Shared records", "Traceable transactions", "Smart contracts"] },
      ],
    },
    {
      kind: "towers",
      title: ["When custom software", "makes sense"],
      items: [
        { label: "Outgrown", name: "Spreadsheets hold you back", text: "Important work depends on files that are slow to update and easy to break." },
        { label: "Disconnected", name: "Your tools don’t talk", text: "People copy the same information from one system into another." },
        { label: "One of a kind", name: "Nothing on sale fits", text: "Ready-made products make you change how you work, instead of helping you do it." },
      ],
    },
    {
      kind: "journey",
      title: ["From first call", "to launch"],
      intro: "You can see what is happening at every stage.",
      items: softwareSteps(
        "We learn how your business works today, who will use the software and what it has to solve.",
        "We put the software live and help your team start using it. It can keep changing as your business does.",
      ),
    },
    {
      kind: "faq",
      items: [
        { question: "Can you work with the systems we already have?", answer: "Often, yes. Tell us what you use today and we will check how a new system could connect to it." },
        { question: "Do we have to build everything at once?", answer: "No. It is usually better to start with the part that helps most, then add to it." },
        { question: "How much will it cost?", answer: "That depends on what you need it to do. Describe the problem you want to solve and we will reply with the next step." },
        { question: "What should we prepare before we talk?", answer: "A short description of the problem, who it affects and any tools you use now is enough to begin." },
      ],
    },
  ],

  "/software/applications": [
    {
      kind: "cards",
      columns: 3,
      title: ["Apps for customers", "and for teams"],
      intro: "Mobile, web or both, built around what people need to get done.",
      items: [
        { name: "Mobile apps", text: "Fast, reliable apps for iOS and Android.", points: ["Customer apps", "Booking and ordering", "Notifications"] },
        { name: "Web applications", text: "From SaaS platforms to complex internal tools.", points: ["Online platforms", "Customer portals", "Admin dashboards"] },
        { name: "Cross-platform apps", text: "One app for every device, in React Native or Flutter.", points: ["iOS and Android together", "Shared code", "A consistent look"] },
        { name: "Enterprise apps", text: "Smoother workflows and easier collaboration for teams.", points: ["Task and approval flows", "Roles and permissions", "Team reporting"] },
        { name: "IoT apps", text: "Control connected devices and see what they report.", points: ["Remote control", "Live readings", "Alerts"] },
        { name: "Blockchain apps", text: "Decentralised applications for many industries.", points: ["Secure transactions", "Permanent records", "Shared trust"] },
      ],
    },
    {
      kind: "towers",
      title: ["Which kind of app", "do you need?"],
      intro: "If you are not sure, tell us who will use it and we will help you decide.",
      items: [
        { label: "Web app", name: "Opens in a browser", text: "Nothing to install. A good fit for portals, dashboards and tools used at a desk." },
        { label: "Cross-platform", name: "One app, both stores", text: "Built once for iOS and Android. A good fit for most customer apps." },
        { label: "Native", name: "Made for one system", text: "Built separately for iOS or Android. A good fit when speed or device features matter most." },
      ],
    },
    {
      kind: "journey",
      title: ["From idea", "to app"],
      intro: "You can try the app as it grows, so there are no surprises at the end.",
      items: softwareSteps(
        "We learn who the app is for, what they want to do with it and what success looks like for you.",
        "We release the app and fix what real use brings up. New features can follow once people are using it.",
      ),
    },
    {
      kind: "faq",
      items: [
        { question: "Can one app work on both iPhone and Android?", answer: "Yes. With React Native or Flutter, one project produces an app for each." },
        { question: "We only have an idea. Is that enough?", answer: "Yes. Tell us who it is for and what it should help them do. We can work out the details together." },
        { question: "Can you build the web version too?", answer: "Yes. We build web applications and websites as well, so they can share the same design and data." },
        { question: "How long does an app take?", answer: "It depends on how much the first version has to do. Share your list of features and we will suggest what to build first." },
      ],
    },
  ],

  "/software/websites": [
    {
      kind: "cards",
      columns: 4,
      title: ["Everything a website", "needs to do its job"],
      intro: "Take the whole service, or only the part you are missing.",
      items: [
        { name: "Website development", text: "Dynamic sites and web applications on current technology.", points: ["Business websites", "Landing pages", "Redesigns"] },
        { name: "Online stores", text: "Secure storefronts that are simple to buy from and to run.", points: ["Product pages", "Cart and checkout", "Order management"] },
        { name: "UI/UX design", text: "Interfaces designed around the people who use them.", points: ["Page layouts", "Clear navigation", "Your brand’s style"] },
        { name: "Digital marketing", text: "Planned campaigns that help the right people find you.", points: ["Search visibility", "Social media", "Online campaigns"] },
      ],
    },
    {
      kind: "towers",
      title: ["What a good website", "does for you"],
      items: [
        { label: "Found", name: "People can find it", text: "Clear pages and sensible structure help search engines understand what you offer." },
        { label: "Understood", name: "Visitors get it quickly", text: "They can see what you do, who it is for and what to do next." },
        { label: "Chosen", name: "It is easy to act", text: "Calling, writing or buying takes only a few steps, on a phone or a computer." },
      ],
    },
    {
      kind: "journey",
      title: ["From blank page", "to live website"],
      intro: "Five clear stages, with your feedback at each one.",
      items: softwareSteps(
        "We learn about your business, your customers and what you want the website to bring you.",
        "We put the website live and check that everything works. You can add pages and campaigns later.",
      ),
    },
    {
      kind: "faq",
      items: [
        { question: "Can you redesign our current website?", answer: "Yes. Send us the address and tell us what is not working for you, and we will start from there." },
        { question: "Will it work on phones?", answer: "Yes. We design every page for phones as well as larger screens." },
        { question: "Can we start with a small site and add a store later?", answer: "Yes. Tell us at the start that you plan to sell online, so the site is ready for it." },
        { question: "What do you need from us?", answer: "Your logo, any text and photos you already have, and a few websites you like. We can begin with less." },
      ],
    },
  ],

  "/partners/college": [
    {
      kind: "colleges",
      title: ["Some of the colleges", "we work with"],
    },
    {
      kind: "cards",
      columns: 4,
      title: ["What your college", "gets from us"],
      items: [
        { name: "Placement drives", text: "Exclusive campus drives that connect your students with companies that are hiring." },
        { name: "Student training", text: "Technical, aptitude and communication skills, with practical work in every session." },
        { name: "Faculty development", text: "Teaching methods and current technology for your educators." },
        { name: "Internships", text: "Practical experience for students before they apply for their first job." },
      ],
    },
    {
      kind: "journey",
      title: ["How a partnership", "begins"],
      intro: "It starts with a conversation about your students.",
      items: [
        { name: "Tell us about your campus", text: "Share your courses, the number of students and how placements work today." },
        { name: "Choose the program", text: "We suggest a mix of student training, faculty development and placement support." },
        { name: "Train your students", text: "Workshops, practice and mock interviews prepare them for what recruiters test." },
        { name: "Welcome the companies", text: "Placement drives bring employers to campus to meet students who are ready." },
      ],
    },
    { kind: "testimonials" },
    {
      kind: "faq",
      items: [
        { question: "Where are your partner colleges?", answer: "We work with 20 colleges in 8 cities across 4 states. Most of the colleges shown here are in Karnataka." },
        { question: "Can we start with training and add placement drives later?", answer: "Yes. Tell us what matters most this year, and we will plan around it." },
        { question: "Which courses do you cover?", answer: "Engineering and MBA students have specialist tracks. Aptitude, reasoning and communication training suits every course." },
        { question: "Who should contact you?", answer: "Anyone responsible for placements, training or academics can write to us or call." },
      ],
    },
  ],

  "/partners/industry": [
    {
      kind: "companies",
      title: ["You will be", "in good company"],
    },
    {
      kind: "cards",
      columns: 4,
      title: ["Four ways", "to work with us"],
      intro: "Start with one, and add others when they are useful.",
      items: [
        { name: "Hire on campus", text: "Join a placement drive at one of our partner colleges and meet candidates in person." },
        { name: "Offer internships", text: "Give students practical experience, and see how they work before you hire." },
        { name: "Shape the training", text: "Tell us which skills you hire for, so our courses can follow the market." },
        { name: "Train your team", text: "Corporate programs for the professionals you already have, at every level." },
      ],
    },
    {
      kind: "towers",
      title: ["Students who arrive", "prepared"],
      intro: "Before they meet you, our students work on three things.",
      items: [
        { label: "Skills", name: "The technology", text: "Practical training in the subjects companies ask for, from Java to Gen AI." },
        { label: "Thinking", name: "The aptitude", text: "Regular work on quantitative, logical and verbal ability." },
        { label: "Confidence", name: "The interview", text: "Mock interviews with feedback, so they can show you what they know." },
      ],
    },
    {
      kind: "journey",
      title: ["How a campus drive", "comes together"],
      intro: "You tell us who you need. We help you meet them.",
      items: [
        { name: "Share the roles", text: "Tell us the jobs or internships, the skills they need and when people should start." },
        { name: "Find the right campus", text: "We look at which partner colleges and courses match what you are hiring for." },
        { name: "Meet the students", text: "You visit the campus, present your company and interview the candidates." },
        { name: "Make your offers", text: "You choose who to hire. We help you and the college keep in touch." },
      ],
    },
    {
      kind: "subjects",
      title: ["Skills our students", "are learning"],
      intro: "Select a subject to see what it covers.",
    },
    {
      kind: "faq",
      items: [
        { question: "What kind of roles can we hire for?", answer: "Our students come mainly from engineering and MBA courses. Share the role and we will tell you whether we can help." },
        { question: "Can we offer internships only?", answer: "Yes. Internships are a good way to start, and they help students as much as they help you." },
        { question: "Can you train people in the skills we use?", answer: "Tell us which ones. Knowing what companies need is how we decide what to teach." },
        { question: "How do we begin?", answer: "Send us the roles, the number of people and your dates. We will reply with the next step." },
      ],
    },
  ],

  "/contact": [
    {
      kind: "cards",
      columns: 3,
      title: ["What to put", "in your message"],
      intro: "A few details help us give you a useful first answer.",
      items: [
        { name: "Colleges", text: "Tell us about your students and your placement season.", points: ["Courses and number of students", "Skills they need most", "When you want to start"] },
        { name: "Companies", text: "Tell us who you want to hire, train or build software for.", points: ["Roles, or the team to train", "The problem software should solve", "Your dates"] },
        { name: "Students and professionals", text: "Tell us where you are now and where you want to be.", points: ["Your course or current role", "The job you want", "Subjects you are interested in"] },
      ],
    },
    {
      kind: "faq",
      items: [
        { question: "I am a student. Should I write to you or ask my college?", answer: "Either is fine. If your college already works with us, your placement office will know about the current programs." },
        { question: "I already have a learning account. Where do I log in?", answer: "Use the LMS login button at the top of this page. On a phone, it is inside the menu." },
        { question: "Can I visit your office?", answer: "Please call or write first, so the right person is there to meet you." },
      ],
    },
  ],
} satisfies Record<string, Section[]>;

export type PagePath = keyof typeof pages;
