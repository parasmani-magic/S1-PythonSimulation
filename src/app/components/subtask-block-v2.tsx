import { useState } from "react";
import {
  Play,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Square,
  Copy,
  Check,
  RotateCcw,
  Terminal,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Subtask } from "./data";

interface SubtaskBlockV2Props {
  subtask: Subtask;
  index: number;
  onRun: (id: string) => void;
  onCodeChange: (id: string, code: string) => void;
  originalCode: string;
}

export function SubtaskBlockV2({
  subtask,
  index,
  onRun,
  onCodeChange,
  originalCode,
}: SubtaskBlockV2Props) {
  const isRunning = subtask.status === "running";
  const [copied, setCopied] = useState(false);
  const [outputCollapsed, setOutputCollapsed] = useState(false);
  const hasChanges = subtask.code !== originalCode;

  const lineCount = subtask.code.split("\n").length;

  const handleCopy = () => {
    navigator.clipboard.writeText(subtask.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Status badge colors
  const statusConfig = {
    idle: { bg: "bg-[#1e293b]", text: "text-[#64748b]", label: "Ready" },
    running: {
      bg: "bg-[#1e40af]/20",
      text: "text-[#60a5fa]",
      label: "Running",
    },
    success: {
      bg: "bg-[#16a34a]/15",
      text: "text-[#4ade80]",
      label: "Success",
    },
    error: {
      bg: "bg-[#dc2626]/15",
      text: "text-[#f87171]",
      label: "Error",
    },
  };

  const st = statusConfig[subtask.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.07 }}
      className="rounded-xl border border-[#e2e5ea] overflow-hidden"
      style={{
        boxShadow: "0 2px 8px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.01)",
      }}
      id={`subtask-${subtask.id}`}
    >
      {/* ─── Cell toolbar (Jupyter-inspired) ─── */}
      <div
        className="flex items-center justify-between px-3 py-2 bg-[#f8f9fb] border-b border-[#e5e7eb]"
        style={{ minHeight: "40px" }}
      >
        <div className="flex items-center gap-2">
          {/* Run button — integrated in toolbar (Fitts's Law: consistent location) */}
          <motion.button
            onClick={() => onRun(subtask.id)}
            disabled={isRunning}
            whileHover={isRunning ? {} : { scale: 1.05 }}
            whileTap={isRunning ? {} : { scale: 0.92 }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              isRunning
                ? "bg-[#dbeafe] text-[#2563eb]"
                : "bg-[#003A70] text-white hover:bg-[#002a52] shadow-sm hover:shadow-md"
            }`}
            style={{ fontSize: "12px", fontWeight: 600 }}
            aria-label={`Run subtask ${subtask.id}`}
          >
            {isRunning ? (
              <Loader2 size={13} className="animate-spin" />
            ) : (
              <Play size={12} fill="currentColor" />
            )}
            {isRunning ? "Running..." : "Run"}
          </motion.button>

          {/* Divider */}
          <div className="w-px h-5 bg-[#e5e7eb]" />

          {/* Cell label */}
          <div className="flex items-center gap-1.5">
            <span
              className={`px-1.5 py-0.5 rounded font-mono ${
                subtask.status === "success"
                  ? "bg-[#dcfce7] text-[#16a34a]"
                  : subtask.status === "error"
                  ? "bg-[#fef2f2] text-[#dc2626]"
                  : "bg-[#f0f5ff] text-[#003A70]"
              }`}
              style={{ fontSize: "10.5px", fontWeight: 700 }}
            >
              [{subtask.id.toUpperCase()}]
            </span>
            <span
              className="text-[#374151]"
              style={{ fontSize: "13px", fontWeight: 500 }}
            >
              {subtask.title}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1">
          {/* Status badge */}
          <div
            className={`flex items-center gap-1 px-2 py-0.5 rounded-full ${st.bg}`}
          >
            {subtask.status === "success" && (
              <CheckCircle2 size={11} className={st.text} />
            )}
            {subtask.status === "error" && (
              <AlertTriangle size={11} className={st.text} />
            )}
            {subtask.status === "running" && (
              <Loader2 size={11} className={`${st.text} animate-spin`} />
            )}
            <span className={st.text} style={{ fontSize: "10px", fontWeight: 600 }}>
              {st.label}
            </span>
          </div>

          {/* Toolbar actions */}
          {hasChanges && (
            <button
              onClick={() => onCodeChange(subtask.id, originalCode)}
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
            {copied ? (
              <Check size={13} className="text-[#16a34a]" />
            ) : (
              <Copy size={13} />
            )}
          </button>
        </div>
      </div>

      {/* ─── Code editor (dark) ─── */}
      <div className="flex bg-[#0f172a]">
        {/* Line numbers */}
        <div
          className="py-3 pl-3 pr-2 select-none border-r border-[#1e293b]"
          style={{ minWidth: "44px" }}
        >
          {Array.from({ length: lineCount }, (_, i) => (
            <div
              key={i}
              className="text-right text-[#334155]"
              style={{
                fontSize: "12px",
                lineHeight: "20px",
                fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>

        {/* Code area */}
        <textarea
          value={subtask.code}
          onChange={(e) => onCodeChange(subtask.id, e.target.value)}
          spellCheck={false}
          className="flex-1 bg-transparent text-[#e2e8f0] p-3 pl-2 resize-none outline-none focus:ring-0 border-none"
          style={{
            fontSize: "12px",
            lineHeight: "20px",
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            tabSize: 4,
            caretColor: "#60a5fa",
          }}
          aria-label={`Code editor for subtask ${subtask.id}`}
        />
      </div>

      {/* ─── Output (dark terminal style) ─── */}
      <div className="border-t border-[#1e293b]">
        {/* Output header */}
        <button
          onClick={() => setOutputCollapsed(!outputCollapsed)}
          className="w-full flex items-center justify-between px-3 py-1.5 bg-[#0c1322] hover:bg-[#111b2e] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            {subtask.status === "running" ? (
              <Loader2
                size={12}
                className="text-[#60a5fa] animate-spin"
              />
            ) : subtask.status === "error" ? (
              <AlertTriangle size={12} className="text-[#f87171]" />
            ) : subtask.status === "success" ? (
              <Terminal size={12} className="text-[#4ade80]" />
            ) : (
              <Terminal size={12} className="text-[#475569]" />
            )}
            <span
              className={
                subtask.status === "error"
                  ? "text-[#f87171]"
                  : subtask.status === "success"
                  ? "text-[#4ade80]"
                  : subtask.status === "running"
                  ? "text-[#60a5fa]"
                  : "text-[#64748b]"
              }
              style={{ fontSize: "11px", fontWeight: 600 }}
            >
              {subtask.status === "running"
                ? "Running..."
                : subtask.status === "error"
                ? "Error Output"
                : subtask.status === "success"
                ? "Output"
                : "Output"}
            </span>
            {hasChanges && subtask.status !== "idle" && (
              <span
                className="text-[#f59e0b] bg-[#f59e0b]/10 px-1.5 py-0.5 rounded"
                style={{ fontSize: "9px", fontWeight: 600 }}
              >
                MODIFIED
              </span>
            )}
          </div>
          {subtask.output && (
            outputCollapsed ? (
              <ChevronDown size={13} className="text-[#475569]" />
            ) : (
              <ChevronUp size={13} className="text-[#475569]" />
            )
          )}
        </button>

        {/* Output content */}
        <AnimatePresence>
          {!outputCollapsed && (
            <motion.div
              initial={false}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="overflow-hidden"
            >
              <div
                className="bg-[#0a0f1a] min-h-[48px] max-h-[200px] overflow-auto px-3 py-2.5"
                style={{ scrollbarWidth: "thin" }}
              >
                <AnimatePresence mode="wait">
                  {subtask.status === "idle" && !subtask.output ? (
                    <div
                      className="flex items-center h-[32px] text-[#334155]"
                      style={{
                        fontSize: "12px",
                        fontFamily:
                          "'JetBrains Mono', 'Fira Code', monospace",
                      }}
                    >
                      <span className="text-[#475569] mr-2">$</span> Run
                      cell to see output
                    </div>
                  ) : subtask.status === "running" ? (
                    <motion.div
                      key="running"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2 text-[#60a5fa]"
                      style={{
                        fontSize: "12px",
                        fontFamily:
                          "'JetBrains Mono', 'Fira Code', monospace",
                      }}
                    >
                      <span className="text-[#475569]">$</span>
                      <span className="inline-flex gap-0.5">
                        <span
                          className="animate-bounce"
                          style={{ animationDelay: "0ms" }}
                        >
                          ·
                        </span>
                        <span
                          className="animate-bounce"
                          style={{ animationDelay: "150ms" }}
                        >
                          ·
                        </span>
                        <span
                          className="animate-bounce"
                          style={{ animationDelay: "300ms" }}
                        >
                          ·
                        </span>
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
                        subtask.status === "error"
                          ? "text-[#fca5a5]"
                          : "text-[#c8d6e5]"
                      }`}
                      style={{
                        fontSize: "12px",
                        lineHeight: "18px",
                        fontFamily:
                          "'JetBrains Mono', 'Fira Code', monospace",
                      }}
                    >
                      {subtask.output}
                    </motion.pre>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
