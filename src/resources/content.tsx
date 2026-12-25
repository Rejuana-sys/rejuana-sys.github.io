import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Rejuana",
  lastName: "Afrin",
  name: `Rejuana Afrin`,
  role: "Computer Science and Information Security",
  avatar: "/images/avatar.jpg",
  email: "rijuana1970@gmail.com",
  languages: [], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: true,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My weekly newsletter about creativity and engineering</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/Rejuana-sys",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://www.linkedin.com/in/rejuana-afrin/",
    essential: true,
  },
  {
    name: "Email",
    icon: "gmail",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: false,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/rejuana-portfolio.jpg",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: "Portfolio website showcasing my work in computer science and information security",
  headline: <>Building bridges between design and code</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Once UI</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured work
        </Text>
      </Row>
    ),
    href: "/work/",
  },
  subline: (
    <>
      I'm {person.firstName}, a Computer Science and Information Security student interested in
      cybersecurity and building practical technology projects.
    </>
  ),
  availability: "Open to new projects",
  ticker: [
    "Design systems",
    "Interface design",
    "Prototyping",
    "Frontend engineering",
    "Motion",
    "Developer experience",
  ],
  contact: {
    title: "Have a project in mind?",
    description: "I'm open to new collaborations. Say hi and tell me what you're building.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/",
  label: "About",
  title: `${person.name} | Cybersecurity Portfolio`,
  description: "Computer Science and Information Security student at John Jay College. Explore my cybersecurity projects, security labs, academic achievements, and experience.",
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "About",
    description: (
      <>
        I am a senior at John Jay College of Criminal Justice, majoring in Computer Science and
        Information Security, with interests in cybersecurity, digital forensics, and AI security.
        I am particularly fascinated by how AI can help identify cancer in medical images, analyze DNA
        variants and RNA gene expression, and uncover patterns that support medical research and diagnosis.
        Through academic projects, hands on security labs, and my experience as an educator, I have
        strengthened my technical, problem solving, and communication skills. I aspire to become a
        Cybersecurity Engineer who helps build secure and trustworthy technologies, especially in fields
        where sensitive data and human lives are involved.
      </>
    ),
  },
  currentWork: {
    display: true,
    title: "Work",
    role: "Home Tutor",
    description: "I currently work part time as a home tutor, teaching math, science, and computer science to middle school students.",
  },
  projects: {
    display: true,
    title: "Projects",
  },
  labs: {
    display: true,
    title: "Labs",
    entries: [
      {
        title: "Lab Challenges (Easy NYITSec CTF 2026)",
        description: "Explored foundational cybersecurity concepts through introductory capture the flag challenges. Practiced logical reasoning and interpreting clues in a controlled environment.",
      },
      {
        title: "Lab Challenges (Intermediate NYITSec CTF 2026)",
        description: "Explored more challenging cybersecurity scenarios that required connecting multiple security concepts. Focused on analytical thinking and evaluating findings through structured problem solving.",
      },
      {
        title: "Cryptography (Intro to Cybersecurity)",
        description: "Studied the fundamentals of encryption, decryption, and digital data protection. Explored how cryptographic algorithms and keys support the confidentiality and integrity of information.",
      },
      {
        title: "Web Security (Intro to Cybersecurity)",
        description: "Examined common security risks in web applications and how they affect users and data. Developed an understanding of secure application design and the importance of validating input.",
      },
      {
        title: "Dealing With Data (Playing With Programs)",
        description: "Explored how programs represent, encode, and interpret different types of data. Practiced understanding data formats and transformations used in computing and security.",
      },
      {
        title: "Talking Web (Playing With Programs)",
        description: "Explored how browsers, web servers, and applications communicate through HTTP requests and responses. Developed an understanding of the structure and security implications of web communication.",
      },
      {
        title: "Hello Hackers",
        description: "Practiced interacting with the Linux terminal through basic commands and command arguments. Developed familiarity with the command line as a foundation for cybersecurity labs.",
      },
      {
        title: "Pondering Paths",
        description: "Explored the Linux filesystem using absolute and relative file paths. Strengthened navigation skills and understanding of how programs locate files and directories.",
      },
      {
        title: "Comprehending Commands",
        description: "Practiced fundamental Linux commands for inspecting, organizing, and comparing files. Developed command line proficiency through practical exercises in a controlled environment.",
      },
      {
        title: "Pondering PATH",
        description: "Explored how the PATH environment variable determines where a shell searches for programs. Examined why trusted executable locations and careful environment configuration are important for system security.",
      },
      {
        title: "Silly Shenanigans",
        description: "Explored unexpected behavior in Linux command line environments through controlled exercises. Strengthened attention to system behavior, permissions, and the consequences of unsafe assumptions.",
      },
      {
        title: "Daring Destruction",
        description: "Examined the consequences of destructive operations within an isolated lab environment. Developed an appreciation for data protection, cautious system administration, and limiting the impact of unintended changes.",
      },
    ],
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "New York Junior Tennis and Learning",
        timeframe: "Jun 2025 to Aug 2025 · 3 mos",
        role: "Activity Specialist",
        employmentType: "Part time",
        achievements: [],
        images: [],
      },
      {
        company: "Queens Community House",
        timeframe: "Jun 2023 to Aug 2023 · 3 mos",
        role: "Activity Specialist",
        employmentType: "Part time",
        location: "QCH Beacon, P.S. 149Q The Christa McAuliffe School · On site",
        achievements: [],
        images: [],
      },
      {
        company: "City Film (The MFA in Film Program at CCNY)",
        timeframe: "Nov 2022 to May 2023 · 7 mos",
        role: "Archive Assistant",
        employmentType: "Part time",
        achievements: [],
        images: [],
      },
      {
        company: "Queens Community House",
        timeframe: "Aug 2021 to Jun 2022 · 11 mos",
        role: "Teaching Profession (Activity Specialist)",
        employmentType: "Part time",
        location: "I.S. 145 Joseph Pulitzer",
        achievements: [],
        images: [],
      },
      {
        company: "Queens Community House",
        timeframe: "Jul 2019 to Aug 2021 · 2 yrs 2 mos",
        role: "Volunteer Assistant",
        employmentType: "Part time",
        location: "34th Avenue, Queens, NY 11372 and Jacob A. Riis Neighborhood Settlement",
        achievements: [
          <>Taught students in third and fourth grades through summer and after school programs.</>,
        ],
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "John Jay College of Criminal Justice (CUNY)",
        description: <>Bachelor of Science (B.S.) in Computer Science and Information Security</>,
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills",
    skills: [
      { title: "Figma (Software)" },
      { title: "Wix" },
      { title: "Canva" },
      { title: "C++" },
      { title: "Python" },
      { title: "AutoCAD" },
      { title: "Leadership" },
      { title: "Digital Art" },
      { title: "Traditional Art (on Paper)" },
    ],
  },
  certificates: {
    display: true,
    title: "Certificates & Honors",
    entries: [
      {
        title: "Dean’s List",
        issuer: "John Jay College of Criminal Justice (CUNY)",
        description: "Recognition for academic excellence.",
      },
      {
        title: "SHAPE (Summer High School Academic Program for Engineers)",
        issuer: "Columbia University",
        description: "Developed a Minesweeper game using Python as part of the engineering enrichment program.",
      },
      {
        title: "Summer Institute",
        issuer: "Girls in Tech, Inc.",
        description: "Designed an application model as part of the technology program.",
      },
      {
        title: "Career and Technical Education (CTE)",
        description: "AutoCAD certificate in computer aided design.",
      },
      {
        title: "National Honor Society Scholarship (National Semifinalist)",
        issuer: "National Honor Society",
        issued: "May 2021",
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  label: "Projects",
  title: `Projects: ${person.name}`,
  description: `Academic projects in computer science and information security by ${person.name}`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery: ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Images by https://lorant.one
  // These are placeholder images, replace with your own
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [
    {
      src: "/images/gallery/horizontal-1.jpg",
      alt: "image",
      // Optional: a name and year for search engines
      title: "Mountains above the clouds",
      year: "2024",
    },
    {
      src: "/images/gallery/vertical-4.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/horizontal-3.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/vertical-1.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/vertical-2.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/horizontal-2.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/horizontal-4.jpg",
      alt: "image",
    },
    {
      src: "/images/gallery/vertical-3.jpg",
      alt: "image",
    },
  ],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };
