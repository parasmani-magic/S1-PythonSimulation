import {
  BookOpen,
  Play,
  Code2,
  Terminal,
  ChevronRight,
  Lightbulb,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { motion } from "motion/react";

export function OverviewPanel() {
  const steps = [
    {
      icon: <ChevronRight size={18} />,
      title: "Navigate Tasks",
      desc: "Use the left sidebar to expand tasks and click on subtasks. Tasks are ordered sequentially.",
    },
    {
      icon: <Code2 size={18} />,
      title: "Edit Code",
      desc: "Each subtask has a Python code editor pre-filled with starter code. Modify as needed.",
    },
    {
      icon: <Play size={18} fill="currentColor" />,
      title: "Run Subtasks",
      desc: "Click the Run button to execute your code. Output appears below the editor.",
    },
    {
      icon: <Terminal size={18} />,
      title: "Review Output",
      desc: "Check the output panel for results, errors, or visualizations. Fix and re-run as needed.",
    },
  ];

  return (
    <div className="max-w-3xl mx-auto py-10 px-6">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-[#003A70] to-[#0077c2] shadow-lg mb-4">
            <BookOpen size={26} className="text-white" />
          </div>
          <h1 className="text-[#111827] mb-2" style={{ fontSize: "24px", fontWeight: 600 }}>
            Welcome to Your Assessment
          </h1>
          <p className="text-[#6b7280] max-w-lg mx-auto" style={{ fontSize: "14px", lineHeight: 1.7 }}>
            This environment contains 5 tasks with multiple subtasks each.
            Complete them by writing Python code and reviewing the output.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 gap-4 mb-10">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.08 }}
              className="bg-white rounded-2xl border border-[#e5e7eb] p-5"
              style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
            >
              <div className="w-9 h-9 rounded-xl bg-[#f0f5ff] text-[#003A70] flex items-center justify-center mb-3">
                {step.icon}
              </div>
              <h3 className="text-[#1f2937] mb-1" style={{ fontSize: "14px", fontWeight: 600 }}>
                {step.title}
              </h3>
              <p className="text-[#6b7280]" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Tips */}
        <div
          className="bg-gradient-to-r from-[#fffbeb] to-[#fef9c3] rounded-2xl border border-[#fde68a] p-5"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
        >
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb size={16} className="text-[#d97706]" />
            <span className="text-[#92400e]" style={{ fontSize: "13px", fontWeight: 600 }}>
              Tips for Success
            </span>
          </div>
          <ul className="space-y-2">
            {[
              "Complete tasks in order — later tasks may depend on earlier outputs.",
              "Use the Notes panel to jot down observations as you go.",
              "Your progress is automatically saved. You can exit and return anytime.",
              "Review error messages carefully — they often point to the exact issue.",
            ].map((tip, i) => (
              <li key={i} className="flex items-start gap-2">
                <CheckCircle2 size={14} className="text-[#d97706] mt-0.5 shrink-0" />
                <span className="text-[#78350f]" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                  {tip}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}
