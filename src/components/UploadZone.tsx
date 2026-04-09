import { useCallback, useRef, useState } from "react";
import { Upload, FileText } from "lucide-react";

interface UploadZoneProps {
  onFileSelect: (file: File) => void;
  disabled?: boolean;
}

const UploadZone = ({ onFileSelect, disabled }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      if (disabled) return;
      const file = e.dataTransfer.files[0];
      if (file) onFileSelect(file);
    },
    [onFileSelect, disabled]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      className={`
        group relative cursor-pointer rounded-2xl p-12 text-center 
        transition-all duration-300 
        glass-surface
        ${isDragging ? "scale-[1.02] glow-primary" : ""}
        ${disabled ? "pointer-events-none opacity-50" : "hover:scale-[1.01]"}
      `}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        className="hidden"
        onChange={handleChange}
      />

      <div className="relative z-10 flex flex-col items-center gap-4">
        <div
          className={`
            flex h-16 w-16 items-center justify-center rounded-2xl 
            bg-primary/10 transition-all duration-300
            group-hover:bg-primary/20 group-hover:scale-110
            ${isDragging ? "scale-110 bg-primary/20" : ""}
          `}
        >
          <Upload className="h-7 w-7 text-primary transition-transform duration-300 group-hover:-translate-y-0.5" />
        </div>

        <div>
          <p className="text-lg font-medium text-foreground">
            Drop your resume here
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            PDF, DOC, DOCX, or TXT — up to 10MB
          </p>
        </div>

        <div className="mt-2 inline-flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2 text-sm text-primary transition-colors duration-200 group-hover:bg-primary/20">
          <FileText className="h-4 w-4" />
          Browse files
        </div>
      </div>

      {/* Ambient glow on hover */}
      <div className="absolute inset-0 rounded-2xl bg-primary/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
    </div>
  );
};

export default UploadZone;
