import { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Info,
  CheckCircle2,
  Clock,
  Hash,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SubtaskBlockV2 } from "./subtask-block-v2";
import type { Task } from "./data";

interface TaskPanelV2Props {
  task: Task;
  totalTasks: number;
  onRun: (subtaskId: string) => void;
  onCodeChange: (subtaskId: string, code: string) => void;
  originalSubtaskCodes: Record<string, string>;
}

export function TaskPanelV2({
  task,
  totalTasks,
  onRun,
  onCodeChange,
  originalSubtaskCodes,
}: TaskPanelV2Props) {
  const [instructionsExpanded, setInstructionsExpanded] = useState(true);
  const completedCount = task.subtasks.filter(
    (s) => s.status === "success"
  ).length;

  return (
    <div className="flex flex-col h-full">
      {/* ─── Sticky task breadcrumb bar ─── */}
      <div
        className="sticky top-0 z-10 px-6 py-2.5 flex items-center justify-between border-b border-[#e5e7eb] bg-white/95 backdrop-blur-md"
        style={{
          boxShadow: "0 1px 3px rgba(0,0,0,0.03)",
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#003A70] text-white"
            style={{ fontSize: "11px", fontWeight: 700 }}
          >
            <Hash size={12} />
            Task {task.id} of {totalTasks}
          </div>
          <span
            className="text-[#1f2937]"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            {task.title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {completedCount === task.subtasks.length ? (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#dcfce7] text-[#16a34a]">
              <CheckCircle2 size={12} />
              <span style={{ fontSize: "11px", fontWeight: 600 }}>
                All complete
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f3f4f6] text-[#6b7280]">
              <Clock size={12} />
              <span style={{ fontSize: "11px", fontWeight: 500 }}>
                {completedCount}/{task.subtasks.length} done
              </span>
            </div>
          )}
        </div>
      </div>

      {/* ─── Scrollable content ─── */}
      <div
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className="max-w-4xl mx-auto py-6 px-6">
          {/* Task description */}
          <p
            className="text-[#6b7280] mb-5"
            style={{ fontSize: "13.5px", lineHeight: 1.7 }}
          >
            {task.description}
          </p>

          {/* ─── Collapsible instructions card ─── */}
          <div
            className="rounded-xl border border-[#dbe4f0] overflow-hidden mb-7"
            style={{
              boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
            }}
          >
            <button
              onClick={() => setInstructionsExpanded(!instructionsExpanded)}
              className="w-full flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#f8faff] to-[#f0f5ff] hover:from-[#f0f5ff] hover:to-[#e8efff] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-md bg-[#003A70]/10 flex items-center justify-center">
                  <Info size={13} className="text-[#003A70]" />
                </div>
                <span
                  className="text-[#003A70]"
                  style={{ fontSize: "13px", fontWeight: 600 }}
                >
                  Instructions
                </span>
              </div>
              {instructionsExpanded ? (
                <ChevronUp size={15} className="text-[#003A70]/50" />
              ) : (
                <ChevronDown size={15} className="text-[#003A70]/50" />
              )}
            </button>
            <AnimatePresence>
              {instructionsExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 py-3.5 bg-white border-t border-[#e8f0fe]">
                    <p
                      className="text-[#4b5563]"
                      style={{
                        fontSize: "13px",
                        lineHeight: 1.75,
                      }}
                    >
                      {task.instructions}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* ─── Subtask cells (notebook-style) ─── */}
          <div className="flex flex-col gap-4">
            {task.subtasks.map((subtask, idx) => (
              <SubtaskBlockV2
                key={subtask.id}
                subtask={subtask}
                index={idx}
                onRun={onRun}
                onCodeChange={onCodeChange}
                originalCode={
                  originalSubtaskCodes[subtask.id] || subtask.code
                }
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
