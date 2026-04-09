import { useCallback, useEffect, useState } from "react";
import { api, ResumeData, ResumePhase } from "@/lib/api";
import BootSequence from "@/components/BootSequence";
import CursorGlow from "@/components/CursorGlow";
import UploadZone from "@/components/UploadZone";
import AIProcessing from "@/components/AIProcessing";
import ResumeReview from "@/components/ResumeReview";
import CompletionView from "@/components/CompletionView";
import { Sparkles } from "lucide-react";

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
      // Auto-trigger enhancement
      setTimeout(() => handleEnhance(result.id), 600);
    } catch {
      setError("Upload failed. Please try again.");
      setPhase("error");
    }
  }, []);

  const handleEnhance = async (id: string) => {
    setPhase("enhancing");

    // Simulate AI stages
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
      {/* Atmosphere */}
      <div className="fixed inset-0 gradient-mesh" />
      <div className="fixed inset-0 noise-overlay" />
      <CursorGlow />

      {/* Content */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-16">
        {/* Header */}
        <div className="mb-12 text-center animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary font-medium mb-4">
            <Sparkles className="h-3 w-3" />
            AI-Powered Enhancement
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-gradient">ResumeAI</span>
          </h1>
          <p className="mt-3 text-sm text-muted-foreground max-w-md mx-auto">
            Transform your resume with intelligent enhancement. 
            Better keywords, stronger impact, higher interview rates.
          </p>
        </div>

        {/* Main card */}
        <div className="w-full max-w-xl">
          {/* Upload */}
          {(phase === "idle" || phase === "uploading") && (
            <div className="animate-scale-in">
              <UploadZone
                onFileSelect={handleUpload}
                disabled={phase === "uploading"}
              />
              {phase === "uploading" && (
                <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground animate-fade-in">
                  <div className="h-3 w-3 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                  Processing upload...
                </div>
              )}
            </div>
          )}

          {/* AI Processing */}
          {phase === "enhancing" && (
            <div className="glass-surface rounded-2xl animate-scale-in">
              <AIProcessing stage={aiStage} />
            </div>
          )}

          {/* Review */}
          {phase === "enhanced" && enhancedData && resumeData && (
            <ResumeReview
              original={resumeData}
              enhanced={enhancedData}
              onGenerate={handleGenerate}
              isGenerating={false}
            />
          )}

          {/* Generating */}
          {phase === "generating" && enhancedData && resumeData && (
            <ResumeReview
              original={resumeData}
              enhanced={enhancedData}
              onGenerate={handleGenerate}
              isGenerating={true}
            />
          )}

          {/* Complete */}
          {phase === "completed" && (
            <div className="glass-surface rounded-2xl">
              <CompletionView onReset={handleReset} />
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-4 rounded-xl bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive animate-fade-up">
              {error}
              <button
                onClick={handleReset}
                className="ml-2 underline hover:no-underline"
              >
                Retry
              </button>
            </div>
          )}
        </div>

        {/* Phase indicator */}
        {phase !== "idle" && phase !== "completed" && (
          <div className="mt-8 flex items-center gap-2 animate-fade-in">
            {(["uploading", "enhancing", "enhanced", "generating"] as const).map((p, i) => (
              <div key={p} className="flex items-center gap-2">
                <div
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-500 ${
                    phase === p
                      ? "bg-primary scale-125"
                      : (["uploading", "enhancing", "enhanced", "generating"].indexOf(phase) > i)
                      ? "bg-primary/60"
                      : "bg-muted"
                  }`}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
