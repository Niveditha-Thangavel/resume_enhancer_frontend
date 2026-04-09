import { ResumeData } from "@/lib/api";
import { ChevronDown, Sparkles, TrendingUp } from "lucide-react";
import { useState } from "react";

interface ResumeReviewProps {
  original: ResumeData["original"];
  enhanced: NonNullable<ResumeData["enhanced"]>;
  onGenerate: () => void;
  isGenerating: boolean;
}

const ResumeReview = ({ original, enhanced, onGenerate, isGenerating }: ResumeReviewProps) => {
  const [expandedSection, setExpandedSection] = useState<string | null>("experience");

  return (
    <div className="animate-fade-up space-y-6">
      {/* Score header */}
      <div className="flex items-center justify-between glass-surface rounded-2xl p-6">
        <div>
          <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-1">Enhancement Score</p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-heading font-bold text-gradient">{enhanced.score}</span>
            <span className="text-sm text-muted-foreground">/100</span>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-success/10 px-3 py-1.5 text-xs text-success font-medium">
          <TrendingUp className="h-3.5 w-3.5" />
          +47% improvement
        </div>
      </div>

      {/* Enhanced title & summary */}
      <div className="glass-surface-subtle rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs text-primary font-medium uppercase tracking-[0.15em]">
          <Sparkles className="h-3.5 w-3.5" />
          Enhanced Profile
        </div>
        <div>
          <h3 className="font-heading text-xl font-semibold text-foreground">{enhanced.name}</h3>
          <p className="text-sm text-primary mt-0.5">{enhanced.title}</p>
        </div>
        <p className="text-sm leading-relaxed text-secondary-foreground">{enhanced.summary}</p>
      </div>

      {/* Experience sections */}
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
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform duration-300 ${
                expandedSection === `exp-${i}` ? "rotate-180" : ""
              }`}
            />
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

      {/* Skills */}
      <div className="glass-surface-subtle rounded-2xl p-5">
        <p className="text-xs uppercase tracking-[0.15em] text-muted-foreground mb-3">Skills</p>
        <div className="flex flex-wrap gap-2">
          {enhanced.skills.map((skill) => (
            <span key={skill} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary font-medium">
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Generate button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className={`
          w-full rounded-2xl py-4 font-heading font-semibold text-sm tracking-wide
          transition-all duration-300
          ${isGenerating 
            ? "bg-muted text-muted-foreground" 
            : "bg-primary text-primary-foreground hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] active:scale-[0.99]"
          }
        `}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <div className="h-4 w-4 rounded-full border-2 border-muted-foreground border-t-transparent animate-spin" />
            Generating PDF...
          </span>
        ) : (
          "Generate Enhanced Resume"
        )}
      </button>
    </div>
  );
};

export default ResumeReview;
