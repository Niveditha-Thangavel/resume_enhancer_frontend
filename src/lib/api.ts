// Mock API service — simulates backend with realistic delays

export type ResumePhase = 
  | "idle" 
  | "uploading" 
  | "uploaded" 
  | "enhancing" 
  | "enhanced" 
  | "generating" 
  | "completed" 
  | "error";

export interface ResumeData {
  id: string;
  fileName: string;
  original: {
    name: string;
    title: string;
    summary: string;
    experience: { company: string; role: string; duration: string; bullets: string[] }[];
    skills: string[];
  };
  enhanced?: {
    name: string;
    title: string;
    summary: string;
    experience: { company: string; role: string; duration: string; bullets: string[] }[];
    skills: string[];
    score: number;
  };
}

const delay = (ms: number) => new Promise(r => setTimeout(r, ms));

const mockOriginal = {
  name: "Alex Morgan",
  title: "Software Developer",
  summary: "Experienced developer with 5 years working on web applications. Good at React and Node.",
  experience: [
    {
      company: "TechCorp Inc.",
      role: "Frontend Developer",
      duration: "2021 – Present",
      bullets: [
        "Worked on the main product dashboard",
        "Fixed bugs and added features",
        "Helped with code reviews",
      ],
    },
    {
      company: "StartupXYZ",
      role: "Junior Developer",
      duration: "2019 – 2021",
      bullets: [
        "Built web pages using React",
        "Worked with the backend team",
        "Participated in daily standups",
      ],
    },
  ],
  skills: ["React", "JavaScript", "HTML/CSS", "Node.js", "Git"],
};

const mockEnhanced = {
  name: "Alex Morgan",
  title: "Senior Frontend Engineer",
  summary: "Results-driven frontend engineer with 5+ years of expertise in building high-performance web applications. Specialized in React architecture, design systems, and cross-functional collaboration that drives measurable business outcomes.",
  experience: [
    {
      company: "TechCorp Inc.",
      role: "Senior Frontend Developer",
      duration: "2021 – Present",
      bullets: [
        "Architected and delivered a real-time analytics dashboard serving 50K+ daily active users, reducing page load time by 40%",
        "Led migration from legacy jQuery codebase to React 18, improving developer velocity by 3x and reducing bundle size by 60%",
        "Established code review standards and mentored 4 junior developers, resulting in 35% fewer production incidents",
      ],
    },
    {
      company: "StartupXYZ",
      role: "Frontend Developer",
      duration: "2019 – 2021",
      bullets: [
        "Developed 12+ customer-facing features using React and TypeScript, contributing to 25% increase in user retention",
        "Designed and implemented RESTful API integration layer, reducing data fetching latency by 45%",
        "Spearheaded adoption of automated testing, achieving 85% code coverage across frontend modules",
      ],
    },
  ],
  skills: ["React 18", "TypeScript", "Next.js", "Design Systems", "Performance Optimization", "CI/CD", "GraphQL", "Tailwind CSS"],
  score: 94,
};

export const api = {
  upload: async (file: File): Promise<{ id: string; data: ResumeData["original"] }> => {
    await delay(2000);
    return { id: crypto.randomUUID(), data: mockOriginal };
  },

  enhance: async (id: string): Promise<{ enhanced: ResumeData["enhanced"] }> => {
    await delay(4000);
    return { enhanced: mockEnhanced };
  },

  generate: async (id: string): Promise<{ downloadUrl: string }> => {
    await delay(2500);
    return { downloadUrl: `/api/resume/download/${id}` };
  },

  download: (id: string): string => {
    return `/api/resume/download/${id}`;
  },
};
