import { useState } from "react";
import {
  ChevronRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Loader2,
  Info,
  ExternalLink,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Task, Subtask } from "./data";

interface SidebarProps {
  tasks: Task[];
  activeTaskId: number | null;
  activeSubtaskId: string | null;
  expandedTasks: Set<number>;
  onToggleTask: (taskId: number) => void;
  onSelectSubtask: (taskId: number, subtaskId: string) => void;
  onOverview: () => void;
  isOverview: boolean;
  overviewTriggerRef?: React.RefObject<HTMLButtonElement | null>;
}

function getTaskProgress(task: Task) {
  const completed = task.subtasks.filter(
    (s) => s.status === "success"
  ).length;
  return { completed, total: task.subtasks.length };
}

function SubtaskStatusIcon({ status }: { status: Subtask["status"] }) {
  switch (status) {
    case "success":
      return <CheckCircle2 size={14} className="text-[#16a34a] shrink-0" />;
    case "running":
      return <Loader2 size={14} className="text-[#2563eb] animate-spin shrink-0" />;
    case "error":
      return <Circle size={14} className="text-[#dc2626] shrink-0" />;
    default:
      return <Circle size={14} className="text-[#d1d5db] shrink-0" />;
  }
}

export function Sidebar({
  tasks,
  activeTaskId,
  activeSubtaskId,
  expandedTasks,
  onToggleTask,
  onSelectSubtask,
  onOverview,
  isOverview,
  overviewTriggerRef,
}: SidebarProps) {
  return (
    <aside
      className="w-[280px] min-w-[280px] bg-[#fafbfc] border-r border-[#e5e7eb] flex flex-col h-full overflow-hidden"
      role="navigation"
      aria-label="Task navigation"
    >
      {/* Overview help module — visually distinct from tasks (Gestalt: common region + figure/ground) */}
      <div className="px-3 pt-3 pb-1">
        <div className="mb-1.5 px-1">
          <span className="text-[#9ca3af] uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 600 }}>
            Resources
          </span>
        </div>
        <motion.button
          ref={overviewTriggerRef}
          onClick={onOverview}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.985 }}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border transition-all cursor-pointer group ${
            isOverview
              ? "bg-[#eff6ff] border-[#003A70]/20 shadow-md"
              : "bg-white border-[#e5e7eb] hover:border-[#003A70]/25 hover:shadow-md"
          }`}
          style={{
            boxShadow: isOverview
              ? "0 2px 8px rgba(0,58,112,0.12), 0 1px 2px rgba(0,0,0,0.04)"
              : "0 1px 3px rgba(0,0,0,0.04)",
          }}
          aria-label="Open assessment overview and instructions"
          title="How to perform tasks in this assessment"
        >
          {/* Icon container — gradient bg makes it clearly different from task progress circles */}
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#003A70] to-[#0077c2] flex items-center justify-center shrink-0 shadow-sm">
            <BookOpen size={14} className="text-white" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div className="text-[#1f2937] group-hover:text-[#003A70] transition-colors" style={{ fontSize: "12.5px", fontWeight: 600 }}>
              Overview
            </div>
            <div className="text-[#9ca3af] group-hover:text-[#6b7280] transition-colors" style={{ fontSize: "10.5px", lineHeight: 1.3 }}>
              How it works
            </div>
          </div>
          {/* CTA chevron — signals interactivity (Fitts's Law: clear affordance) */}
          <ChevronRight
            size={14}
            className="text-[#c4c9d4] group-hover:text-[#003A70] transition-colors shrink-0"
          />
        </motion.button>
      </div>

      {/* Divider — Gestalt proximity: separates help from tasks */}
      <div className="mx-4 my-1.5 border-t border-[#e5e7eb]/60" />

      {/* Task list */}
      <div className="flex-1 overflow-y-auto px-3 pb-4" style={{ scrollbarWidth: "thin" }}>
        <div className="flex items-center justify-between mb-2 px-1">
          <span className="text-[#9ca3af] uppercase tracking-wider" style={{ fontSize: "10px", fontWeight: 600 }}>
            Tasks
          </span>
        </div>
        <div className="flex flex-col gap-1">
          {tasks.map((task) => {
            const isExpanded = expandedTasks.has(task.id);
            const isActive = activeTaskId === task.id;
            const progress = getTaskProgress(task);
            const allDone = progress.completed === progress.total;

            return (
              <div key={task.id}>
                {/* Task header */}
                <button
                  onClick={() => onToggleTask(task.id)}
                  className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg transition-all cursor-pointer group ${
                    isActive
                      ? "bg-white shadow-sm border border-[#e0e4ea]"
                      : "hover:bg-white/60"
                  }`}
                  aria-expanded={isExpanded}
                  aria-controls={`task-${task.id}-subtasks`}
                >
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronRight size={14} className="text-[#9ca3af] group-hover:text-[#6b7280]" />
                  </motion.div>

                  {/* Progress circle */}
                  <div className="relative w-5 h-5 shrink-0">
                    <svg width="20" height="20" viewBox="0 0 20 20">
                      <circle
                        cx="10" cy="10" r="8"
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth="2"
                      />
                      <circle
                        cx="10" cy="10" r="8"
                        fill="none"
                        stroke={allDone ? "#16a34a" : "#003A70"}
                        strokeWidth="2"
                        strokeDasharray={`${(progress.completed / progress.total) * 50.27} 50.27`}
                        strokeLinecap="round"
                        transform="rotate(-90 10 10)"
                        className="transition-all duration-500"
                      />
                    </svg>
                    {allDone && (
                      <CheckCircle2
                        size={12}
                        className="absolute top-1 left-1 text-[#16a34a]"
                      />
                    )}
                  </div>

                  <div className="flex-1 text-left">
                    <div className="text-[#1f2937]" style={{ fontSize: "13px", fontWeight: 500 }}>
                      Task {task.id}
                    </div>
                  </div>
                  <span className="text-[#9ca3af]" style={{ fontSize: "11px" }}>
                    {progress.completed}/{progress.total}
                  </span>
                </button>

                {/* Subtasks */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      id={`task-${task.id}-subtasks`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="ml-5 pl-4 border-l-2 border-[#e5e7eb] py-1">
                        {task.subtasks.map((sub) => {
                          const isSubActive =
                            activeTaskId === task.id &&
                            activeSubtaskId === sub.id;
                          return (
                            <button
                              key={sub.id}
                              onClick={() => onSelectSubtask(task.id, sub.id)}
                              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                                isSubActive
                                  ? "bg-[#eff6ff] text-[#003A70]"
                                  : "text-[#6b7280] hover:bg-[#f3f4f6] hover:text-[#374151]"
                              }`}
                              aria-current={isSubActive ? "true" : undefined}
                            >
                              <SubtaskStatusIcon status={sub.status} />
                              <span
                                style={{
                                  fontSize: "12.5px",
                                  fontWeight: isSubActive ? 500 : 400,
                                }}
                                className="truncate"
                              >
                                {sub.title}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom: overall progress */}
      <div className="p-3 border-t border-[#e5e7eb] bg-white/50">
        {(() => {
          const total = tasks.reduce((a, t) => a + t.subtasks.length, 0);
          const done = tasks.reduce(
            (a, t) => a + t.subtasks.filter((s) => s.status === "success").length,
            0
          );
          const pct = total > 0 ? (done / total) * 100 : 0;
          return (
            <div>
              <div className="flex justify-between mb-1.5">
                <span className="text-[#6b7280]" style={{ fontSize: "11px", fontWeight: 500 }}>
                  Overall Progress
                </span>
                <span className="text-[#374151]" style={{ fontSize: "11px", fontWeight: 600 }}>
                  {done}/{total}
                </span>
              </div>
              <div className="h-1.5 bg-[#e5e7eb] rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-[#003A70] to-[#0ea5e9] rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                />
              </div>
            </div>
          );
        })()}
      </div>
    </aside>
  );
}