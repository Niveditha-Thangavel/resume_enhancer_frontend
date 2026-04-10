import { useCallback, useEffect, useRef, useState } from "react";
import { 
  Sparkles, 
  Upload, 
  FileText, 
  ChevronDown, 
  TrendingUp, 
  Download, 
  CheckCircle2, 
  RotateCcw 
} from "lucide-react";
import BootSequence from "@/components/BootSequence";

// --- API Mock ---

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

const api = {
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

// --- Components ---

const CursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return <div ref={glowRef} className="cursor-glow hidden md:block" />;
};

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const UploadZone = ({ onFileSelect, disabled }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  }, [onFileSelect, disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      className={`group relative cursor-pointer rounded-2xl p-12 text-center transition-all duration-300 glass-surface ${isDragging ? "scale-[1.02] glow-primary" : ""} ${disabled ? "pointer-events-none opacity-50" : "hover:scale-[1.01]"}`}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input ref={inputRef} type="file" accept=".pdf,.doc,.docx,.txt" className="hidden" onChange={handleChange} />
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-300 group-hover:bg-primary/20 group-hover:scale-110 ${isDragging ? "scale-110 bg-primary/20" : ""}`}>
          <Upload className="h-7 w-7 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
        </div>
        <div>
          <p className="text-lg font-medium text-foreground">Drop your resume here</p>
          <p className="mt-1 text-sm text-muted-foreground">PDF, DOC, DOCX, or TXT — up to 10MB</p>
        </div>
        <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm text-primary transition-colors duration-200 group-hover:bg-primary/20">
          <FileText className="h-4 w-4" />
          Browse files
        </div>
      </div>
      <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
};

interface AIProcessingProps {
  stage: "parsing" | "analyzing" | "rewriting" | "optimizing";
}

const stageMessages = {
  parsing: ["Parsing resume structure...", "Extracting sections and metadata...", "Identifying content hierarchy..."],
  analyzing: ["Analyzing keyword density...", "Evaluating impact metrics...", "Benchmarking against industry standards..."],
  rewriting: ["Rewriting bullet points for impact...", "Quantifying achievements...", "Strengthening action verbs..."],
  optimizing: ["Optimizing for ATS compatibility...", "Final quality assessment...", "Preparing enhanced resume..."],
};

const AIProcessing = ({ stage }: AIProcessingProps) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const messages = stageMessages[stage];

  useEffect(() => {
    setMessageIndex(0);
    const interval = setInterval(() => {
      setMessageIndex((prev) => Math.min(prev + 1, messages.length - 1));
    }, 800);
    return () => clearInterval(interval);
  }, [stage, messages.length]);

  return (
    <div className="flex flex-col items-center gap-8 py-12">
      <div className="relative">
        <div className="h-20 w-20 rounded-full bg-primary/20 animate-glow-pulse" />
        <div className="absolute inset-2 rounded-full bg-primary/30 animate-glow-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute inset-4 rounded-full bg-primary/40 animate-glow-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute inset-[26px] rounded-full bg-primary" />
      </div>
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-4">{stage}</p>
        <div className="space-y-2 min-h-[80px]">
          {messages.slice(0, messageIndex + 1).map((msg, i) => (
            <p key={msg} className="text-sm text-muted-foreground animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="inline-block mr-2 text-primary/60">→</span>{msg}
            </p>
          ))}
        </div>
      </div>
      <div className="w-64 h-1 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
          style={{ width: stage === "parsing" ? "25%" : stage === "analyzing" ? "50%" : stage === "rewriting" ? "75%" : "95%" }}
        />
      </div>
    </div>
  );
};

interface ResumeReviewProps {
  original: ResumeData["original"];
  enhanced: NonNullable<ResumeData["enhanced"]>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const ResumeReview = ({ enhanced, onGenerate, isGenerating }: ResumeReviewProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>("experience");

  return (
    <div className="animate-fade-up space-y-6">
      <div className="flex items-center justify-between glass-surface rounded-2xl p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Enhancement Score</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-heading font-bold text-gradient">{enhanced.score}</span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs text-success font-medium">
          <TrendingUp className="h-3.5 w-3.5" />+47% improvement
        </div>
      </div>
      <div className="glass-surface-subtle rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs text-primary font-medium uppercase tracking-[0.15em]">
          <Sparkles className="h-3.5 w-3.5" />Enhanced Profile
        </div>
        <div>
          <h3 className="font-heading text-xl font-semibold text-foreground">{enhanced.name}</h3>
          <p className="text-sm text-primary mt-0.5">{enhanced.title}</p>
        </div>
        <p className="text-sm leading-relaxed text-secondary-foreground">{enhanced.summary}</p>
      </div>
      {enhanced.experience.map((exp, i) => (
        <div key={i} className="glass-surface-subtle rounded-2xl overflow-hidden">
          <button
            className="w-full flex items-center justify-between p-5 text-left transition-colors duration-200 hover:bg-muted/30"
            onClick={() => setExpandedSection(expandedSection === `exp-${i}` ? null : `exp-${i}`)}
          >
            <div>
              <p className="font-medium text-foreground">{exp.role}</p>
              <p className="text-sm text-muted-foreground">{exp.company} · {exp.duration}</p>
            </div>
            <ChevronDown className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${expandedSection === `exp-${i}` ? "rotate-180" : ""}`} />
          </button>
          {expandedSection === `exp-${i}` && (
            <div className="px-5 pb-5 space-y-3 animate-fade-up">
              {exp.bullets.map((bullet, j) => (
                <div key={j} className="flex gap-3 text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                  <span className="text-secondary-foreground leading-relaxed">{bullet}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <div className="glass-surface-subtle rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3">Skills</p>
        <div className="flex flex-wrap gap-2">
          {enhanced.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary font-medium">{skill}</span>
          ))}
        </div>
      </div>
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className={`w-full rounded-2xl py-4 font-heading font-semibold text-sm tracking-wide transition-all duration-300 ${isGenerating ? "bg-muted text-muted-foreground" : "bg-primary text-primary-foreground hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] active:scale-[0.99]"}`}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <div className="h-4 w-4 rounded-full border-2 border-muted-foreground border-t-transparent animate-spin" />Generating PDF...
          </span>
        ) : ("Generate Enhanced Resume")}
      </button>
    </div>
  );
};

interface CompletionViewProps {
  onReset: () => void;
}

const CompletionView = ({ onReset }: CompletionViewProps) => {
  return (
    <div className="flex flex-col items-center gap-8 py-12 animate-scale-in">
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-success/20 animate-glow-pulse scale-150" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-success/20">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
      </div>
      <div className="text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">Resume Ready</h2>
        <p className="mt-2 text-sm text-muted-foreground">Your AI-enhanced resume has been generated successfully.</p>
      </div>
      <div className="flex gap-3">
        <button className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] active:scale-[0.98]">
          <Download className="h-4 w-4" />Download PDF
        </button>
        <button onClick={onReset} className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium text-muted-foreground glass-surface-subtle transition-all duration-300 hover:scale-[1.03] hover:text-foreground active:scale-[0.98]">
          <RotateCcw className="h-4 w-4" />Start Over
        </button>
      </div>
    </div>
  );
};

// --- Main Page ---

type AIStage = "parsing" | "analyzing" | "rewriting" | "optimizing";

const Index = () => {
  const [booted, setBooted] = useState(false);
  const [phase, setPhase] = useState<ResumePhase>("idle");
  const [resumeId, setResumeId] = useState<string | null>(null);
  const [resumeData, setResumeData] = useState<ResumeData["original"] | null>(null);
  const [enhancedData, setEnhancedData] = useState<ResumeData["enhanced"] | null>(null);
  const [aiStage, setAiStage] = useState<AIStage>("parsing");
  const [error, setError] = useState<string | null>(null);

  const handleUpload = useCallback(async (file: File) => {
    setPhase("uploading");
    setError(null);
    try {
      const result = await api.upload(file);
      setResumeId(result.id);
      setResumeData(result.data);
      setPhase("uploaded");
      setTimeout(() => handleEnhance(result.id), 600);
    } catch {
      setError("Upload failed. Please try again.");
      setPhase("error");
    }
  }, []);

  const handleEnhance = async (id: string) => {
    setPhase("enhancing");
    const stages: AIStage[] = ["parsing", "analyzing", "rewriting", "optimizing"];
    for (let i = 0; i < stages.length; i++) {
      setTimeout(() => setAiStage(stages[i]), i * 1000);
    }
    try {
      const result = await api.enhance(id);
      setEnhancedData(result.enhanced);
      setPhase("enhanced");
    } catch {
      setError("Enhancement failed. Please try again.");
      setPhase("error");
    }
  };

  const handleGenerate = async () => {
    if (!resumeId) return;
    setPhase("generating");
    try {
      await api.generate(resumeId);
      setPhase("completed");
    } catch {
      setError("Generation failed. Please try again.");
      setPhase("error");
    }
  };

  const handleReset = () => {
    setPhase("idle");
    setResumeId(null);
    setResumeData(null);
    setEnhancedData(null);
    setError(null);
  };

  if (!booted) {
    return <BootSequence onComplete={() => setBooted(true)} />;
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="fixed inset-0 gradient-mesh" />
      <div className="fixed inset-0 noise-overlay" />
      <CursorGlow />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
        <div className="mb-12 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary font-medium mb-4">
            <Sparkles className="h-3 w-3" />AI-Powered Enhancement
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-gradient">ResumeAI</span>
          </h1>
          <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
            Transform your resume with intelligent enhancement. Better keywords, stronger impact, higher interview rates.
          </p>
        </div>
        <div className="w-full max-w-xl">
          {(phase === "idle" || phase === "uploading") && (
            <div className="animate-scale-in">
              <UploadZone onFileSelect={handleUpload} disabled={phase === "uploading"} />
              {phase === "uploading" && (
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground animate-fade-in">
                  <div className="h-3 w-3 rounded-full border-2 border-primary border-t-transparent animate-spin" />Processing upload...
                </div>
              )}
            </div>
          )}
          {phase === "enhancing" && (
            <div className="glass-surface rounded-2xl animate-scale-in">
              <AIProcessing stage={aiStage} />
            </div>
          )}
          {(phase === "enhanced" || phase === "generating") && enhancedData && resumeData && (
            <ResumeReview
              original={resumeData}
              enhanced={enhancedData}
              onGenerate={handleGenerate}
              isGenerating={phase === "generating"}
            />
          )}
          {phase === "completed" && (
            <div className="glass-surface rounded-2xl">
              <CompletionView onReset={handleReset} />
            </div>
          )}
          {error && (
            <div className="mt-4 rounded-xl bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive animate-fade-up">
              {error}
              <button onClick={handleReset} className="ml-2 underline hover:no-underline">Retry</button>
            </div>
          )}
        </div>
        {phase !== "idle" && phase !== "completed" && (
          <div className="mt-8 flex items-center gap-2 animate-fade-in">
            {(["uploading", "enhancing", "enhanced", "generating"] as const).map((p, i) => (
              <div key={p} className="flex items-center gap-2">
                <div className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${phase === p ? "bg-primary scale-125" : (["uploading", "enhancing", "enhanced", "generating"].indexOf(phase) > i) ? "bg-primary/60" : "bg-muted"}`} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
