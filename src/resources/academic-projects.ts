// Portfolio case-study content, with report-backed summaries when available.
export type ProjectTheme = "identity" | "geometry" | "inventory" | "banking" | "concurrency" | "cryptography";

export type AcademicProject = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  overview: string;
  contribution?: string;
  focus: string[];
  theme: ProjectTheme;
};

export const projectIntro =
  "Throughout my college journey, I have worked on a variety of computer science and information security projects. Here are a few of my selected academic projects, highlighting my technical skills, problem solving, and hands on learning.";

export const academicProjects: AcademicProject[] = [
  {
    slug: "agent-guard",
    title: "Agent Guard",
    category: "AI security and identity governance",
    summary: "A team research project exploring how AI agents can operate with controlled identities, permissions, and accountability.",
    overview: "Agent Guard is a team research and design project that examines how organizations can govern AI agent access. We proposed an identity and permission framework, studied security incidents, and evaluated the framework in a controlled Python simulation using routine tasks and security test scenarios.",
    contribution: "My portion focused on the permission checking workflow, temporary access, credential protection, and human approval for higher risk actions.",
    focus: ["AI security", "Identity governance", "Least privilege", "Audit logging"],
    theme: "identity",
  },
  {
    slug: "openssl",
    title: "OpenSSL Cryptography",
    category: "Cryptography and information security",
    summary: "A practical cryptography project exploring encryption, asymmetric keys, and secure data handling with OpenSSL.",
    overview: "I used CrypTool Online to explore OpenSSL and compare symmetric encryption approaches, study RSA public and private key concepts, and complete an exercise in decrypting provided sample data. The report documents the learning objectives, experimental results, and practical lessons about secure communication and cryptographic tools.",
    contribution: "I independently completed the assigned cryptographic exercises and documented the outcomes in a final report with supporting screenshots.",
    focus: ["OpenSSL", "Cryptography", "Symmetric encryption", "Public key cryptography", "CrypTool Online"],
    theme: "cryptography",
  },
  {
    slug: "closest-pair-of-points",
    title: "Closest Pair of Points",
    category: "Algorithms and computational geometry",
    summary: "A C++ team project comparing strategies for finding the closest pair among points in a two dimensional space.",
    overview: "Our team implemented and compared brute force and divide and conquer solutions for finding the closest pair of points in two dimensions. On our tested inputs the algorithms returned matching minimum distances, and the divide and conquer implementation ran approximately 40.58 times as fast at 10,000 points.",
    contribution: "I implemented the brute force algorithm, built the comparison program, benchmarked both approaches across five input sizes with 21 trials per size, and verified that the minimum distances matched. I also prepared the timing table and analyzed the results.",
    focus: ["C++", "Algorithm design", "Computational geometry", "Performance analysis"],
    theme: "geometry",
  },
  {
    slug: "ice-cream-shop-manager",
    title: "Ice Cream Shop Manager",
    category: "Software engineering and data structures",
    summary: "A collaborative C++ application for managing shop inventory and sales records.",
    overview: "Our C++ team project models an ice cream shop from the manager’s perspective. It supports managing flavors, restocking inventory, recording sales, and generating stock reports, with file storage that preserves data between sessions.",
    contribution: "My contribution centered on the file management component for storing and retrieving inventory and sales information.",
    focus: ["C++", "Object oriented programming", "File handling", "Team development"],
    theme: "inventory",
  },
  {
    slug: "banking-system",
    title: "Banking System",
    category: "Object oriented software development",
    summary: "A C++ course project exploring the design and organization of a banking application.",
    overview: "This academic programming exercise focuses on modeling a banking system through object oriented concepts and structured program logic.",
    focus: ["C++", "Object oriented programming", "Program design"],
    theme: "banking",
  },
  {
    slug: "producer-consumer",
    title: "Producer and Consumer",
    category: "Operating systems and concurrency",
    summary: "A C++ operating systems project exploring thread synchronization and shared buffer management.",
    overview: "I developed a producer and consumer demonstration using C++ threads, a circular buffer, and Peterson’s algorithm as a classroom exercise in mutual exclusion. The report documents the shared buffer design and an example run with user selected buffer capacity and item count.",
    focus: ["C++", "Multithreading", "Peterson’s algorithm", "Circular buffer"],
    theme: "concurrency",
  },
];

export function getAcademicProject(slug: string) {
  return academicProjects.find((project) => project.slug === slug);
}
