import { useEffect, useState } from "react";

interface AIProcessingProps {
  stage: "parsing" | "analyzing" | "rewriting" | "optimizing";
}

const stageMessages = {
  parsing: [
    "Parsing resume structure...",
    "Extracting sections and metadata...",
    "Identifying content hierarchy...",
  ],
  analyzing: [
    "Analyzing keyword density...",
    "Evaluating impact metrics...",
    "Benchmarking against industry standards...",
  ],
  rewriting: [
    "Rewriting bullet points for impact...",
    "Quantifying achievements...",
    "Strengthening action verbs...",
  ],
  optimizing: [
    "Optimizing for ATS compatibility...",
    "Final quality assessment...",
    "Preparing enhanced resume...",
  ],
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
      {/* Pulsing orb */}
      <div className="relative">
        <div className="h-20 w-20 rounded-full bg-primary/20 animate-glow-pulse" />
        <div className="absolute inset-2 rounded-full bg-primary/30 animate-glow-pulse" style={{ animationDelay: "0.5s" }} />
        <div className="absolute inset-4 rounded-full bg-primary/40 animate-glow-pulse" style={{ animationDelay: "1s" }} />
        <div className="absolute inset-[26px] rounded-full bg-primary" />
      </div>

      {/* Stage label */}
      <div className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-primary font-medium mb-4">
          {stage}
        </p>
        <div className="space-y-2 min-h-[80px]">
          {messages.slice(0, messageIndex + 1).map((msg, i) => (
            <p
              key={msg}
              className="text-sm text-muted-foreground animate-fade-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="inline-block mr-2 text-primary/60">→</span>
              {msg}
            </p>
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-64 h-1 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
          style={{
            width: stage === "parsing" ? "25%" : stage === "analyzing" ? "50%" : stage === "rewriting" ? "75%" : "95%",
            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </div>
    </div>
  );
};

export default AIProcessing;
