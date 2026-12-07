export const profile = {
  name: "Bikram Sharma",
  role: "Software Engineer",
  email: "sharmabikram061@gmail.com",
  site: "bikram-sharma.netlify.app",
  github: "https://github.com/Bikram-sharma",
  resume: "https://drive.google.com/file/d/1B-LuXfaD8r52gI1VNxLhZUfHlGPITo_c/view",
  city: "Thimphu",
  timeZone: "Asia/Thimphu",
};

export const sections = [
  { id: "top", label: "Intro" },
  { id: "about", label: "About" },
  { id: "services", label: "What I do" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certificates" },
  { id: "motto", label: "Motto" },
  { id: "off-clock", label: "Off the clock" },
  { id: "contact", label: "Contact" },
];

export const stats = [
  ["3", "live Conchie products I work on"],
  ["2025", "full-time software engineer at T3 Cloud"],
  ["10+", "languages, frameworks and tools in daily use"],
  ["15", "certificates earned along the way"],
];

export const services = [
  {
    title: "Frontend",
    copy: "Responsive interfaces in React and Next.js, styled with Tailwind. Components that stay readable after the tenth feature request.",
  },
  {
    title: "Backend",
    copy: "Services and APIs in Elixir and Phoenix, the same stack behind the assessment platform I work on every day.",
  },
  {
    title: "Data",
    copy: "PostgreSQL when the shape is known, MongoDB when it isn't. Schemas, queries and auth that hold up under real users.",
  },
  {
    title: "Python",
    copy: "Scripts, data wrangling and the small tools that save a team an afternoon every week.",
  },
  {
    title: "Teamwork",
    copy: "Turning client requirements into scoped features, reviewing code and keeping the codebase consistent.",
  },
  {
    title: "Tooling & DevOps",
    copy: "Git, Docker and AWS. Getting code from a branch to production without drama.",
  },
];

export const clientWork = [
  {
    title: "Conchie Talent",
    href: "https://talent.conchie.com/talent-assessments",
    copy: "Online leadership assessments for Conchie Associates, a US executive-assessment firm. Leaders buy a tier, take a 30-minute assessment and get a report ranked against top performers.",
    meta: "Leadership assessments · Next.js + Phoenix",
    org: "Built at T3 Cloud",
  },
  {
    title: "Evaluations",
    href: "https://evaluations.conchie.com/",
    copy: "The app where invited participants complete the evaluations their organisation assigns them.",
    meta: "Participant app · Next.js",
    org: "Built at T3 Cloud",
  },
  {
    title: "Socrates",
    href: "https://ca-prod-assessments.conchie.com/",
    copy: "The enterprise console where system admins and client admins manage organisations, assessments and results.",
    meta: "Admin platform · Elixir/Phoenix",
    org: "Built at T3 Cloud",
  },
];

export const projects = [
  {
    title: "Auth System",
    href: "https://login-aut-system.netlify.app/signup",
    image: "/images/auth.png",
    copy: "Secure authentication with JWT and role-based access control, user data stored in MongoDB.",
    tags: ["Next.js", "JWT", "MongoDB"],
    kind: "Web app",
  },
  {
    title: "Ticket Booking",
    href: "https://booktheticket.netlify.app",
    image: "/images/ticketbooking.png",
    copy: "Book a ticket, then download or print it. Bookings are stored in MongoDB.",
    tags: ["React", "Express", "MongoDB"],
    kind: "Web app",
  },
  {
    title: "Shop the Shoe",
    href: "https://shoptheshoe.netlify.app/",
    image: "/images/theme.png",
    copy: "Dynamic theme switching for an e-commerce product page, without a reload.",
    tags: ["React", "Tailwind"],
    kind: "E-commerce",
  },
  {
    title: "Drum Machine",
    href: "https://muzic-drum.netlify.app/",
    image: "/images/drum.png",
    copy: "An interactive drum machine you can play by mouse or keyboard, with sound controls.",
    tags: ["React"],
    kind: "Interactive",
  },
  {
    title: "Random Quotes",
    href: "https://random-quote-for-you.netlify.app/",
    image: "/images/quote.png",
    copy: "A new quote on demand with a shifting background and a way to share the line.",
    tags: ["React"],
    kind: "Toy",
  },
  {
    title: "To-Do List",
    href: "https://thetodolists.netlify.app/",
    image: "/images/todo.png",
    copy: "Add, edit, complete and delete tasks in a small, quick list.",
    tags: ["React"],
    kind: "Toy",
  },
];

export const history = [
  {
    year: "2013",
    role: "High School",
    org: "Peljorling Higher Secondary School · Tashicholing",
    span: "Feb 2013 – Dec 2018",
  },
  {
    year: "2018",
    role: "Diploma in Survey Engineering",
    org: "Jigme Namgyel Engineering College · Deothang",
    span: "Aug 2018 – Aug 2020",
  },
  {
    year: "2020",
    role: "Land Surveyor",
    org: "Gyalsung.Infra · Samtse · On site",
    span: "Oct 2020 – Mar 2024",
    points: [
      "Layout for 23 km+ of roads, 17 km+ of combined services and 50+ buildings",
      "Land measurement and mapping with AutoCAD, ArcGIS and LisCAD",
      "Worked alongside engineers and architects on land development",
    ],
  },
  {
    year: "2025",
    role: "Advanced Software Engineering",
    org: "T3 Cloud · Thimphu · Intensive training",
    span: "May 2025 – Sep 2025",
    points: [
      "Four-month intensive program training developers to a global standard",
      "Full-stack fundamentals, team workflows and production-style projects",
      "Hired by T3 Cloud as a software engineer straight after graduating",
    ],
  },
  {
    year: "2025",
    now: true,
    role: "Software Engineer",
    org: "T3 Cloud · Thimphu · Full time",
    span: "Oct 2025 – Present",
    points: [
      "Full-stack engineer on the Conchie product suite for Conchie Associates, a US executive-assessment firm",
      "Conchie Talent: the public store where leaders buy and take leadership assessments and get their reports",
      "Evaluations: the Next.js app where invited participants complete their assigned evaluations",
      "Socrates: the enterprise console for system and client admins, backed by Elixir/Phoenix services",
      "Turn client requirements into reliable, scalable features, and take part in code reviews",
    ],
  },
];

export const certificates = [
  { title: "Relational Database", issuer: "freeCodeCamp", date: "Dec 2026", image: "relational-database.jpg", note: "Developer certification · ~300 hours" },
  { title: "Python", issuer: "freeCodeCamp", date: "Jul 2026", image: "python.jpg", note: "Developer certification · ~300 hours" },
  { title: "Introduction to Elixir", issuer: "CodeSignal", date: "Apr 2026", image: "elixir_intro.jpg", note: "Full learning path" },
  { title: "SQL and Relational Databases 101", issuer: "IBM SkillsBuild", date: "Mar 2026", image: "ibm.jpg", note: "DB0101EN" },
  { title: "Functional Programming in Elixir", issuer: "CodeSignal", date: "Dec 2025", image: "elixir_function.jpg", note: "Introduction to Elixir path" },
  { title: "Structs, Functions and Modules in Elixir", issuer: "CodeSignal", date: "Nov 2025", image: "elixir_structs.jpg", note: "Introduction to Elixir path" },
  { title: "Working with Data Structures in Elixir", issuer: "CodeSignal", date: "Nov 2025", image: "elixir_data.jpg", note: "Introduction to Elixir path" },
  { title: "Getting Started with Elixir", issuer: "CodeSignal", date: "Oct 2025", image: "elixir.jpg", note: "Introduction to Elixir path" },
  { title: "Getting Started with DevOps on AWS", issuer: "AWS", date: "Oct 2025", image: "aws.jpg", note: "AWS Training & Certification" },
  { title: "Claude 101", issuer: "Anthropic", date: "2025", image: "claude.jpg", note: "Certificate of completion" },
  { title: "Introduction to Python", issuer: "Sololearn", date: "Jul 2025", image: "python-sololearn.jpg", note: "Theory and practice" },
  { title: "Front End Development Libraries", issuer: "freeCodeCamp", date: "Oct 2024", image: "freecodecamp.jpg", note: "Developer certification · ~300 hours" },
  { title: "HTML", issuer: "Sololearn", date: "Oct 2020", image: "htmlsololearn.jpg", note: "Course certificate" },
  { title: "CSS", issuer: "Sololearn", date: "Sep 2020", image: "csssololearn.jpg", note: "Course certificate" },
  { title: "JavaScript", issuer: "Sololearn", date: "Sep 2020", image: "javascriptsololearn.jpg", note: "Course certificate" },
];

export const interests = [
  ["Reading", "Whatever is on the nightstand this month."],
  ["Traveling", "Bhutan has more valleys than I have weekends."],
  ["Music", "Always something on while I code."],
  ["Learning new tech", "There is always a new framework, language or tool to take apart."],
];

export const languages = ["English", "Hindi", "Dzongkha", "Nepali"];
