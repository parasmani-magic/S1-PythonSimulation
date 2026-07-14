import { useState, useRef, useEffect } from "react";
import { Copy, Check, RotateCcw } from "lucide-react";

interface CodeEditorProps {
  code: string;
  onChange: (code: string) => void;
  originalCode: string;
}

export function CodeEditor({ code, onChange, originalCode }: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const hasChanges = code !== originalCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    onChange(originalCode);
  };

  // Auto-resize
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = textareaRef.current.scrollHeight + "px";
    }
  }, [code]);

  const lineCount = code.split("\n").length;

  return (
    <div
      className="rounded-xl border border-[#e0e4ea] overflow-hidden"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)" }}
    >
      {/* Editor header */}
      <div className="flex items-center justify-between px-3 py-1.5 bg-[#f8f9fb] border-b border-[#e5e7eb]">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-[#fca5a5]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#fde68a]" />
            <div className="w-2.5 h-2.5 rounded-full bg-[#86efac]" />
          </div>
          <span className="text-[#9ca3af]" style={{ fontSize: "11px" }}>
            Python
          </span>
          {hasChanges && (
            <span className="text-[#f59e0b] bg-[#fffbeb] px-1.5 py-0.5 rounded" style={{ fontSize: "10px", fontWeight: 500 }}>
              Modified
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          {hasChanges && (
            <button
              onClick={handleReset}
              className="p-1 rounded hover:bg-[#e5e7eb] text-[#9ca3af] hover:text-[#6b7280] transition-colors cursor-pointer"
              title="Reset to original"
            >
              <RotateCcw size={13} />
            </button>
          )}
          <button
            onClick={handleCopy}
            className="p-1 rounded hover:bg-[#e5e7eb] text-[#9ca3af] hover:text-[#6b7280] transition-colors cursor-pointer"
            title="Copy code"
          >
            {copied ? <Check size={13} className="text-[#16a34a]" /> : <Copy size={13} />}
          </button>
        </div>
      </div>

      {/* Editor body */}
      <div className="flex bg-[#1e1e2e]">
        {/* Line numbers */}
        <div className="py-3 pl-3 pr-2 select-none" style={{ minWidth: "40px" }}>
          {Array.from({ length: lineCount }, (_, i) => (
            <div
              key={i}
              className="text-right text-[#4a4a6a]"
              style={{ fontSize: "12.5px", lineHeight: "20px", fontFamily: "'JetBrains Mono', monospace" }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Code area */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="flex-1 bg-transparent text-[#cdd6f4] p-3 pl-1 resize-none outline-none focus:ring-0 border-none"
          style={{
            fontSize: "12.5px",
            lineHeight: "20px",
            fontFamily: "'JetBrains Mono', monospace",
            tabSize: 4,
            caretColor: "#89b4fa",
          }}
          aria-label="Code editor"
        />
      </div>
    </div>
  );
}
