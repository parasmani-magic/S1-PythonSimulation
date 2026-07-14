import { Terminal, Loader2, AlertTriangle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface OutputBoxProps {
  output: string;
  status: "idle" | "running" | "success" | "error";
}

export function OutputBox({ output, status }: OutputBoxProps) {
  return (
    <div
      className={`rounded-xl border overflow-hidden transition-colors ${
        status === "error"
          ? "border-[#fca5a5]"
          : status === "success"
          ? "border-[#86efac]"
          : "border-[#e0e4ea]"
      }`}
      style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
    >
      {/* Header */}
      <div
        className={`flex items-center gap-2 px-3 py-2 border-b ${
          status === "error"
            ? "bg-[#fef2f2] border-[#fecaca]"
            : status === "success"
            ? "bg-[#f0fdf4] border-[#bbf7d0]"
            : "bg-[#f8f9fb] border-[#e5e7eb]"
        }`}
      >
        {status === "running" ? (
          <Loader2 size={14} className="text-[#2563eb] animate-spin" />
        ) : status === "error" ? (
          <AlertTriangle size={14} className="text-[#dc2626]" />
        ) : status === "success" ? (
          <CheckCircle2 size={14} className="text-[#16a34a]" />
        ) : (
          <Terminal size={14} className="text-[#9ca3af]" />
        )}
        <span
          className={
            status === "error"
              ? "text-[#dc2626]"
              : status === "success"
              ? "text-[#16a34a]"
              : "text-[#6b7280]"
          }
          style={{ fontSize: "12px", fontWeight: 500 }}
        >
          {status === "running"
            ? "Running..."
            : status === "error"
            ? "Error"
            : status === "success"
            ? "Output"
            : "Output"}
        </span>
      </div>

      {/* Content */}
      <div className="bg-[#fafbfc] min-h-[60px] max-h-[200px] overflow-auto p-3">
        <AnimatePresence mode="wait">
          {status === "idle" && !output ? (
            <div className="flex items-center justify-center h-[40px] text-[#c4c9d4]" style={{ fontSize: "12px" }}>
              Run the code to see output here
            </div>
          ) : status === "running" ? (
            <motion.div
              key="running"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-2 text-[#6b7280]"
              style={{ fontSize: "12.5px", fontFamily: "'JetBrains Mono', monospace" }}
            >
              <span className="inline-flex gap-0.5">
                <span className="animate-bounce" style={{ animationDelay: "0ms" }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: "150ms" }}>.</span>
                <span className="animate-bounce" style={{ animationDelay: "300ms" }}>.</span>
              </span>
              Executing
            </motion.div>
          ) : (
            <motion.pre
              key="output"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`whitespace-pre-wrap ${
                status === "error" ? "text-[#dc2626]" : "text-[#1f2937]"
              }`}
              style={{
                fontSize: "12.5px",
                lineHeight: "18px",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {output}
            </motion.pre>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
