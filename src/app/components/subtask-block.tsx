import { useState } from "react";
import { Play, Loader2, CheckCircle2, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";
import { CodeEditor } from "./code-editor";
import { OutputBox } from "./output-box";
import type { Subtask } from "./data";

interface SubtaskBlockProps {
  subtask: Subtask;
  index: number;
  onRun: (id: string) => void;
  onCodeChange: (id: string, code: string) => void;
  originalCode: string;
}

export function SubtaskBlock({
  subtask,
  index,
  onRun,
  onCodeChange,
  originalCode,
}: SubtaskBlockProps) {
  const isRunning = subtask.status === "running";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.08 }}
      className="bg-white rounded-2xl border border-[#e5e7eb] p-5"
      style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.02)" }}
      id={`subtask-${subtask.id}`}
    >
      {/* Subtask header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onRun(subtask.id)}
            disabled={isRunning}
            className={`flex items-center justify-center w-9 h-9 rounded-xl transition-all cursor-pointer shrink-0 ${
              isRunning
                ? "bg-[#e0e7ff] text-[#6366f1]"
                : "bg-[#003A70] text-white hover:bg-[#002a52] active:scale-[0.93] shadow-sm hover:shadow-md"
            }`}
            aria-label={`Run subtask ${subtask.id}`}
            title={isRunning ? "Running..." : "Run"}
          >
            {isRunning ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Play size={16} fill="currentColor" />
            )}
          </button>
          <div
            className={`w-7 h-7 rounded-lg flex items-center justify-center ${
              subtask.status === "success"
                ? "bg-[#dcfce7]"
                : subtask.status === "error"
                ? "bg-[#fef2f2]"
                : "bg-[#f0f5ff]"
            }`}
          >
            <span
              style={{ fontSize: "11px", fontWeight: 600 }}
              className={
                subtask.status === "success"
                  ? "text-[#16a34a]"
                  : subtask.status === "error"
                  ? "text-[#dc2626]"
                  : "text-[#003A70]"
              }
            >
              {subtask.id.toUpperCase()}
            </span>
          </div>
          <h4 style={{ fontSize: "14px", fontWeight: 500 }} className="text-[#1f2937]">
            {subtask.title}
          </h4>
          {subtask.status === "success" && (
            <CheckCircle2 size={16} className="text-[#16a34a]" />
          )}
          {subtask.status === "error" && (
            <AlertTriangle size={16} className="text-[#dc2626]" />
          )}
        </div>
        <button
          onClick={() => onRun(subtask.id)}
          disabled={isRunning}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all cursor-pointer ${
            isRunning
              ? "bg-[#e0e7ff] text-[#6366f1]"
              : "bg-[#f0f5ff] text-[#003A70] hover:bg-[#dbe8f8] active:scale-[0.97]"
          }`}
          style={{ fontSize: "13px", fontWeight: 500 }}
        >
          {isRunning ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Play size={15} fill="currentColor" />
          )}
          {isRunning ? "Running..." : "Run"}
        </button>
      </div>

      {/* Code Editor */}
      <div className="mb-3">
        <CodeEditor
          code={subtask.code}
          onChange={(code) => onCodeChange(subtask.id, code)}
          originalCode={originalCode}
        />
      </div>

      {/* Output */}
      <OutputBox output={subtask.output} status={subtask.status} />
    </motion.div>
  );
}