import {
  ChevronRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Loader2,
  Sparkles,
  HelpCircle,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type { Task, Subtask } from "./data";

interface SidebarV2Props {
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
  const completed = task.subtasks.filter((s) => s.status === "success").length;
  return { completed, total: task.subtasks.length };
}

function SubtaskDot({ status }: { status: Subtask["status"] }) {
  switch (status) {
    case "success":
      return <CheckCircle2 size={13} className="text-[#4ade80] shrink-0" />;
    case "running":
      return (
        <Loader2 size={13} className="text-[#60a5fa] animate-spin shrink-0" />
      );
    case "error":
      return <Circle size={13} className="text-[#f87171] shrink-0" />;
    default:
      return <Circle size={13} className="text-[#475569] shrink-0" />;
  }
}

export function SidebarV2({
  tasks,
  activeTaskId,
  activeSubtaskId,
  expandedTasks,
  onToggleTask,
  onSelectSubtask,
  onOverview,
  isOverview,
  overviewTriggerRef,
}: SidebarV2Props) {
  const totalSubtasks = tasks.reduce((a, t) => a + t.subtasks.length, 0);
  const completedSubtasks = tasks.reduce(
    (a, t) => a + t.subtasks.filter((s) => s.status === "success").length,
    0
  );
  const overallPct =
    totalSubtasks > 0 ? (completedSubtasks / totalSubtasks) * 100 : 0;

  return (
    <aside
      className="w-[272px] min-w-[272px] flex flex-col h-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0f1729 0%, #162032 100%)",
      }}
      role="navigation"
      aria-label="Task navigation"
    >
      {/* Overview — "Start Here" banner (Gestalt: figure/ground — bright on dark = unmistakable CTA) */}
      <div className="px-3 pt-3.5 pb-1">
        <motion.button
          ref={overviewTriggerRef}
          onClick={onOverview}
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-all cursor-pointer group ${
            isOverview
              ? "border-[#38bdf8]/40 bg-[#0ea5e9]/10"
              : "border-[#1e3a5f] bg-[#0d2847]/50 hover:border-[#38bdf8]/30 hover:bg-[#0ea5e9]/5"
          }`}
          style={{
            boxShadow: isOverview
              ? "0 0 16px rgba(14,165,233,0.15), inset 0 1px 0 rgba(255,255,255,0.04)"
              : "inset 0 1px 0 rgba(255,255,255,0.03)",
          }}
          aria-label="Open assessment overview and instructions"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, #0ea5e9 0%, #38bdf8 100%)",
              boxShadow: "0 2px 8px rgba(14,165,233,0.3)",
            }}
          >
            <Sparkles size={14} className="text-white" />
          </div>
          <div className="flex-1 text-left min-w-0">
            <div
              className="text-[#e2e8f0] group-hover:text-white transition-colors"
              style={{ fontSize: "12.5px", fontWeight: 600 }}
            >
              Start Here
            </div>
            <div
              className="text-[#64748b] group-hover:text-[#94a3b8] transition-colors"
              style={{ fontSize: "10px" }}
            >
              Overview & tutorial
            </div>
          </div>
          <ChevronRight
            size={14}
            className="text-[#475569] group-hover:text-[#94a3b8] transition-colors shrink-0"
          />
        </motion.button>
      </div>

      {/* Section label */}
      <div className="px-4 pt-3 pb-1.5">
        <span
          className="text-[#475569] uppercase tracking-widest"
          style={{ fontSize: "9.5px", fontWeight: 700 }}
        >
          Tasks
        </span>
      </div>

      {/* Task list */}
      <div
        className="flex-1 overflow-y-auto px-3 pb-4"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className="flex flex-col gap-0.5">
          {tasks.map((task) => {
            const isExpanded = expandedTasks.has(task.id);
            const isActive = activeTaskId === task.id;
            const progress = getTaskProgress(task);
            const allDone = progress.completed === progress.total;
            const pct =
              progress.total > 0
                ? (progress.completed / progress.total) * 100
                : 0;

            return (
              <div key={task.id}>
                {/* Task row */}
                <button
                  onClick={() => onToggleTask(task.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg transition-all cursor-pointer group ${
                    isActive
                      ? "bg-[#1e3a5f]/60 border border-[#2563eb]/20"
                      : "hover:bg-[#1a2e4a]/40 border border-transparent"
                  }`}
                  aria-expanded={isExpanded}
                  aria-controls={`task-v2-${task.id}-subtasks`}
                >
                  {/* Task number pill */}
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                      allDone
                        ? "bg-[#16a34a]/20"
                        : isActive
                        ? "bg-[#2563eb]/20"
                        : "bg-[#1e293b]"
                    }`}
                  >
                    {allDone ? (
                      <CheckCircle2 size={13} className="text-[#4ade80]" />
                    ) : (
                      <span
                        className={`${
                          isActive ? "text-[#60a5fa]" : "text-[#64748b]"
                        }`}
                        style={{ fontSize: "11px", fontWeight: 700 }}
                      >
                        {task.id}
                      </span>
                    )}
                  </div>

                  {/* Task info */}
                  <div className="flex-1 text-left min-w-0">
                    <div
                      className={`truncate transition-colors ${
                        isActive ? "text-[#e2e8f0]" : "text-[#94a3b8]"
                      } group-hover:text-[#e2e8f0]`}
                      style={{ fontSize: "12.5px", fontWeight: 500 }}
                    >
                      {task.title}
                    </div>
                    {/* Mini progress bar */}
                    <div className="mt-1.5 h-1 bg-[#1e293b] rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          allDone
                            ? "bg-[#4ade80]"
                            : "bg-gradient-to-r from-[#2563eb] to-[#60a5fa]"
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                      />
                    </div>
                  </div>

                  {/* Chevron */}
                  <motion.div
                    animate={{ rotate: isExpanded ? 90 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronRight
                      size={13}
                      className="text-[#475569] group-hover:text-[#64748b] shrink-0"
                    />
                  </motion.div>
                </button>

                {/* Subtasks */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      id={`task-v2-${task.id}-subtasks`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="ml-[22px] pl-3.5 border-l border-[#1e3a5f] py-0.5">
                        {task.subtasks.map((sub) => {
                          const isSubActive =
                            activeTaskId === task.id &&
                            activeSubtaskId === sub.id;
                          return (
                            <button
                              key={sub.id}
                              onClick={() =>
                                onSelectSubtask(task.id, sub.id)
                              }
                              className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md transition-all cursor-pointer ${
                                isSubActive
                                  ? "bg-[#2563eb]/15 text-[#93c5fd]"
                                  : "text-[#64748b] hover:bg-[#1a2e4a]/40 hover:text-[#94a3b8]"
                              }`}
                              aria-current={
                                isSubActive ? "true" : undefined
                              }
                            >
                              <SubtaskDot status={sub.status} />
                              <span
                                style={{
                                  fontSize: "12px",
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
      <div
        className="px-3.5 py-3 border-t border-[#1e293b]"
        style={{ background: "rgba(0,0,0,0.15)" }}
      >
        <div className="flex justify-between mb-2">
          <span
            className="text-[#64748b]"
            style={{ fontSize: "10.5px", fontWeight: 500 }}
          >
            Overall Progress
          </span>
          <span
            className="text-[#94a3b8]"
            style={{ fontSize: "10.5px", fontWeight: 700 }}
          >
            {completedSubtasks}/{totalSubtasks}
          </span>
        </div>
        <div className="h-1.5 bg-[#1e293b] rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{
              background:
                overallPct === 100
                  ? "linear-gradient(90deg, #16a34a, #4ade80)"
                  : "linear-gradient(90deg, #2563eb, #60a5fa)",
            }}
            initial={{ width: 0 }}
            animate={{ width: `${overallPct}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </aside>
  );
}
