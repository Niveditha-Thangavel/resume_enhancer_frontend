import { Download, CheckCircle2, RotateCcw } from "lucide-react";

interface CompletionViewProps {
  onReset: () => void;
}

const CompletionView = ({ onReset }: CompletionViewProps) => {
  return (
    <div className="flex flex-col items-center gap-8 py-12 animate-scale-in">
      {/* Success orb */}
      <div className="relative">
        <div className="absolute inset-0 rounded-full bg-success/20 animate-glow-pulse scale-150" />
        <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-success/20">
          <CheckCircle2 className="h-10 w-10 text-success" />
        </div>
      </div>

      <div className="text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">Resume Ready</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Your AI-enhanced resume has been generated successfully.
        </p>
      </div>

      <div className="flex gap-3">
        <button
          className="
            flex items-center gap-2 rounded-xl bg-primary px-6 py-3 
            text-sm font-medium text-primary-foreground
            transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(59,130,246,0.3)]
            active:scale-[0.98]
          "
        >
          <Download className="h-4 w-4" />
          Download PDF
        </button>

        <button
          onClick={onReset}
          className="
            flex items-center gap-2 rounded-xl px-6 py-3 
            text-sm font-medium text-muted-foreground
            glass-surface-subtle
            transition-all duration-300 hover:scale-[1.03] hover:text-foreground
            active:scale-[0.98]
          "
        >
          <RotateCcw className="h-4 w-4" />
          Start Over
        </button>
      </div>
    </div>
  );
};

export default CompletionView;
