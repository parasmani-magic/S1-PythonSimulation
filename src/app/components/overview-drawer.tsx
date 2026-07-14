import { useEffect, useRef } from "react";
import {
  X,
  BookOpen,
  ChevronRight,
  Code2,
  Play,
  Terminal,
  Lightbulb,
  CheckCircle2,
  Clock,
  MonitorPlay,
} from "lucide-react";
import { motion } from "motion/react";

interface OverviewDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function OverviewDrawer({ isOpen, onClose, triggerRef }: OverviewDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Focus management: focus close button on open, return focus on close
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => closeButtonRef.current?.focus(), 150);
    }
  }, [isOpen]);

  // Keyboard: Esc to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        // Return focus to trigger button (Jakob's Law: familiar dialog behavior)
        setTimeout(() => triggerRef?.current?.focus(), 50);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose, triggerRef]);

  // Focus trap within drawer
  useEffect(() => {
    if (!isOpen || !drawerRef.current) return;
    const drawer = drawerRef.current;
    const focusableSelector = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

    const handler = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusable = drawer.querySelectorAll(focusableSelector);
      if (focusable.length === 0) return;
      const first = focusable[0] as HTMLElement;
      const last = focusable[focusable.length - 1] as HTMLElement;
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen]);

  const handleClose = () => {
    onClose();
    setTimeout(() => triggerRef?.current?.focus(), 50);
  };

  const steps = [
    {
      icon: <ChevronRight size={16} />,
      title: "Navigate Tasks",
      desc: "Use the left sidebar to expand tasks and click subtasks. Tasks are ordered sequentially but you can jump between them.",
    },
    {
      icon: <Code2 size={16} />,
      title: "Edit Code",
      desc: "Each subtask has a Python code editor with starter code. Modify it to complete the task requirements.",
    },
    {
      icon: <Play size={14} fill="currentColor" />,
      title: "Run Subtasks",
      desc: "Click the Run button next to each subtask to execute your code and see results.",
    },
    {
      icon: <Terminal size={16} />,
      title: "Review Output",
      desc: "Check the output panel below each editor for results or errors. Fix and re-run as needed.",
    },
  ];

  const tips = [
    "Complete tasks in order — later tasks may depend on earlier outputs.",
    "Use the Notes panel to jot down observations as you go.",
    "Your progress is automatically saved. You can exit and return anytime.",
    "Review error messages carefully — they often point to the exact issue.",
  ];

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop — subtle dim so right panel stays contextually visible */}
      {/* Click-outside closes: safe here because Overview is read-only content (no data loss risk) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-40"
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Drawer panel */}
      <motion.div
        ref={drawerRef}
        initial={{ x: -360 }}
        animate={{ x: 0 }}
        exit={{ x: -360 }}
        transition={{ type: "spring", damping: 30, stiffness: 340 }}
        className="fixed top-[54px] left-0 bottom-0 w-[360px] bg-white z-50 flex flex-col overflow-hidden"
        style={{
          boxShadow: "8px 0 32px rgba(0,0,0,0.12), 2px 0 8px rgba(0,0,0,0.06)",
        }}
        role="dialog"
        aria-modal="true"
        aria-label="Assessment Overview"
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-3.5 border-b border-[#e5e7eb] bg-gradient-to-r from-[#fafbfc] to-white shrink-0"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#003A70] to-[#0077c2] flex items-center justify-center shadow-sm">
              <BookOpen size={15} className="text-white" />
            </div>
            <div>
              <h2 className="text-[#111827]" style={{ fontSize: "15px", fontWeight: 600 }}>
                Assessment Overview
              </h2>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            onClick={handleClose}
            className="p-1.5 rounded-lg hover:bg-[#f3f4f6] text-[#9ca3af] hover:text-[#6b7280] transition-colors cursor-pointer"
            aria-label="Close overview"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          <div className="px-5 py-5">
            {/* Welcome section */}
            <div className="mb-5">
              <h3 className="text-[#1f2937] mb-1.5" style={{ fontSize: "13px", fontWeight: 600 }}>
                What you'll do in this assessment
              </h3>
              <p className="text-[#6b7280]" style={{ fontSize: "12.5px", lineHeight: 1.7 }}>
                This environment contains 5 tasks with multiple subtasks each.
                Complete them by writing and running Python code, then reviewing the output.
                Work through all tasks to submit your assessment.
              </p>
            </div>

            {/* Tutorial video placeholder */}
            <div
              className="mb-5 rounded-xl border border-[#e5e7eb] overflow-hidden"
              style={{ boxShadow: "0 1px 4px rgba(0,0,0,0.05)" }}
            >
              <div className="relative bg-gradient-to-br from-[#0f172a] to-[#1e293b] h-[140px] flex items-center justify-center">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                  <div
                    className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20 hover:bg-white/25 transition-colors cursor-pointer"
                  >
                    <MonitorPlay size={20} className="text-white ml-0.5" />
                  </div>
                  <span className="text-white/70" style={{ fontSize: "11px", fontWeight: 500 }}>
                    Watch tutorial video
                  </span>
                </div>
                <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/40 rounded-md px-1.5 py-0.5">
                  <Clock size={10} className="text-white/70" />
                  <span className="text-white/70" style={{ fontSize: "10px" }}>3:42</span>
                </div>
              </div>
              <div className="px-3.5 py-2.5 bg-[#fafbfc]">
                <p className="text-[#6b7280]" style={{ fontSize: "11.5px", lineHeight: 1.5 }}>
                  A short walkthrough of the assessment environment, explaining navigation, code execution, and submission.
                </p>
              </div>
            </div>

            {/* Step-by-step instructions — chunked per Miller's Law */}
            <div className="mb-5">
              <h3 className="text-[#1f2937] mb-3" style={{ fontSize: "13px", fontWeight: 600 }}>
                How to perform tasks
              </h3>
              <div className="flex flex-col gap-2">
                {steps.map((step, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#fafbfc] border border-[#f0f1f3]"
                    style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
                  >
                    <div className="w-7 h-7 rounded-lg bg-[#eff6ff] text-[#003A70] flex items-center justify-center shrink-0 mt-0.5">
                      <span style={{ fontSize: "11px", fontWeight: 700 }}>{i + 1}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 mb-0.5">
                        <span className="text-[#003A70]">{step.icon}</span>
                        <span className="text-[#1f2937]" style={{ fontSize: "12.5px", fontWeight: 600 }}>
                          {step.title}
                        </span>
                      </div>
                      <p className="text-[#6b7280]" style={{ fontSize: "12px", lineHeight: 1.6 }}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tips for success */}
            <div
              className="rounded-xl border border-[#fde68a] bg-gradient-to-br from-[#fffbeb] to-[#fef9c3] p-4"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
            >
              <div className="flex items-center gap-2 mb-2.5">
                <Lightbulb size={14} className="text-[#d97706]" />
                <span className="text-[#92400e]" style={{ fontSize: "12.5px", fontWeight: 600 }}>
                  Tips for Success
                </span>
              </div>
              <ul className="space-y-2">
                {tips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 size={13} className="text-[#d97706] mt-0.5 shrink-0" />
                    <span className="text-[#78350f]" style={{ fontSize: "12px", lineHeight: 1.55 }}>
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Bottom spacer */}
            <div className="h-4" />
          </div>
        </div>

        {/* Footer: quick-close CTA */}
        <div className="px-5 py-3 border-t border-[#e5e7eb] bg-[#fafbfc] shrink-0">
          <button
            onClick={handleClose}
            className="w-full py-2 rounded-xl bg-[#003A70] text-white hover:bg-[#002a52] transition-colors cursor-pointer"
            style={{ fontSize: "13px", fontWeight: 500, boxShadow: "0 1px 4px rgba(0,58,112,0.25)" }}
          >
            Got it, start working
          </button>
        </div>
      </motion.div>
    </>
  );
}