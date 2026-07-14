import { SubtaskBlock } from "./subtask-block";
import type { Task } from "./data";

interface TaskPanelProps {
  task: Task;
  totalTasks: number;
  onRun: (subtaskId: string) => void;
  onCodeChange: (subtaskId: string, code: string) => void;
  originalSubtaskCodes: Record<string, string>;
}

export function TaskPanel({
  task,
  totalTasks,
  onRun,
  onCodeChange,
  originalSubtaskCodes,
}: TaskPanelProps) {
  return (
    <div className="max-w-4xl mx-auto py-8 px-6">
      {/* Breadcrumb / context */}
      <div className="flex items-center gap-2 mb-4">
        <span
          className="bg-[#003A70] text-white px-2.5 py-0.5 rounded-md"
          style={{ fontSize: "11px", fontWeight: 600 }}
        >
          Task {task.id} of {totalTasks}
        </span>
        <span className="text-[#9ca3af]" style={{ fontSize: "12px" }}>•</span>
        <span className="text-[#9ca3af]" style={{ fontSize: "12px" }}>
          {task.subtasks.filter((s) => s.status === "success").length} of{" "}
          {task.subtasks.length} subtasks complete
        </span>
      </div>

      {/* Task heading */}
      <h1 className="text-[#111827] mb-1" style={{ fontSize: "22px", fontWeight: 600 }}>
        {task.title}
      </h1>
      <p className="text-[#6b7280] mb-6" style={{ fontSize: "14px", lineHeight: 1.6 }}>
        {task.description}
      </p>

      {/* Instructions card */}
      <div
        className="bg-gradient-to-br from-[#f8faff] to-[#f0f5ff] rounded-2xl border border-[#dbe4f0] p-5 mb-8"
        style={{ boxShadow: "inset 0 1px 2px rgba(0,58,112,0.04)" }}
      >
        <div className="flex items-center gap-2 mb-2">
          <div className="w-1 h-4 bg-[#003A70] rounded-full" />
          <span className="text-[#003A70]" style={{ fontSize: "13px", fontWeight: 600 }}>
            Instructions
          </span>
        </div>
        <p className="text-[#4b5563]" style={{ fontSize: "13.5px", lineHeight: 1.7 }}>
          {task.instructions}
        </p>
      </div>

      {/* Subtask blocks */}
      <div className="flex flex-col gap-5">
        {task.subtasks.map((subtask, idx) => (
          <SubtaskBlock
            key={subtask.id}
            subtask={subtask}
            index={idx}
            onRun={onRun}
            onCodeChange={onCodeChange}
            originalCode={originalSubtaskCodes[subtask.id] || subtask.code}
          />
        ))}
      </div>
    </div>
  );
}
