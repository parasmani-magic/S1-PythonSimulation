import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

interface TutorialOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const slides = [
  {
    title: "Welcome to the Assessment",
    body: "This environment is designed to help you complete coding tasks efficiently. Let's walk through the key areas.",
    visual: "🎯",
  },
  {
    title: "Task Sidebar",
    body: "The left sidebar shows all 5 tasks. Click the arrow to expand and see subtasks. Your progress is tracked automatically.",
    visual: "📋",
  },
  {
    title: "Code Editor",
    body: "Each subtask has a pre-filled Python editor. Edit the code directly — changes are highlighted with a 'Modified' badge. You can reset anytime.",
    visual: "💻",
  },
  {
    title: "Running Code",
    body: "Click the blue 'Run' button to execute your code. Results appear in the Output panel below. Errors are shown in red with details.",
    visual: "▶️",
  },
  {
    title: "Notes & Progress",
    body: "Use the Notes panel (top right) to save observations. Your progress is saved automatically — you can exit and return anytime.",
    visual: "📝",
  },
];

export function TutorialOverlay({ isOpen, onClose }: TutorialOverlayProps) {
  const [step, setStep] = useState(0);

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Visual */}
        <div className="bg-gradient-to-br from-[#003A70] to-[#0077c2] p-8 text-center relative">
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-1 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
          <div style={{ fontSize: "48px" }}>{slides[step].visual}</div>
        </div>

        {/* Content */}
        <div className="p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.15 }}
            >
              <h3 className="text-[#111827] mb-2" style={{ fontSize: "18px", fontWeight: 600 }}>
                {slides[step].title}
              </h3>
              <p className="text-[#6b7280]" style={{ fontSize: "14px", lineHeight: 1.7 }}>
                {slides[step].body}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between px-6 pb-6">
          {/* Dots */}
          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i === step ? "bg-[#003A70] w-5" : "bg-[#d1d5db]"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-2">
            {step > 0 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-3 py-1.5 rounded-lg border border-[#e5e7eb] text-[#6b7280] hover:bg-[#f9fafb] transition-all cursor-pointer"
                style={{ fontSize: "13px", fontWeight: 500 }}
              >
                <ChevronLeft size={16} />
              </button>
            )}
            {step < slides.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                className="px-4 py-1.5 rounded-lg bg-[#003A70] text-white hover:bg-[#002a52] transition-all cursor-pointer"
                style={{ fontSize: "13px", fontWeight: 500 }}
              >
                Next
              </button>
            ) : (
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-lg bg-[#003A70] text-white hover:bg-[#002a52] transition-all cursor-pointer"
                style={{ fontSize: "13px", fontWeight: 500 }}
              >
                Get Started
              </button>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
