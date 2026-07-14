import { useState } from "react";
import {
  BookOpen,
  StickyNote,
  LogOut,
  X,
  HelpCircle,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onTutorialOpen: () => void;
  onNotesOpen: () => void;
  onExit: () => void;
}

export function Header({ onTutorialOpen, onNotesOpen, onExit }: HeaderProps) {
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  return (
    <>
      <header className="h-14 flex items-center justify-between px-5 border-b border-[#e2e4e9] bg-white/80 backdrop-blur-md z-50 relative"
        style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}
      >
        {/* Left: MFA Logo */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#003A70] to-[#00639E] flex items-center justify-center shadow-sm">
              <span className="text-white" style={{ fontSize: "11px", fontWeight: 700, fontFamily: "'Inter', sans-serif", letterSpacing: "0.5px" }}>MFA</span>
            </div>
            <div>
              <span className="text-[#003A70]" style={{ fontSize: "15px", fontWeight: 600, fontFamily: "'Inter', sans-serif" }}>
                MFA Institute
              </span>
              <span className="text-[#6b7280] ml-2" style={{ fontSize: "12px", fontWeight: 400 }}>
                Assessment Environment
              </span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-1">
          <button
            onClick={onTutorialOpen}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#111827] transition-all cursor-pointer"
            style={{ fontSize: "13px", fontWeight: 500 }}
            aria-label="Open tutorial"
          >
            <HelpCircle size={16} />
            Tutorial
          </button>
          <button
            onClick={onNotesOpen}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[#4b5563] hover:bg-[#f3f4f6] hover:text-[#111827] transition-all cursor-pointer"
            style={{ fontSize: "13px", fontWeight: 500 }}
            aria-label="Open notes"
          >
            <StickyNote size={16} />
            Notes
          </button>
          <div className="w-px h-6 bg-[#e5e7eb] mx-1" />
          <button
            onClick={() => setShowExitConfirm(true)}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-[#dc2626] hover:bg-[#fef2f2] transition-all cursor-pointer"
            style={{ fontSize: "13px", fontWeight: 500 }}
            aria-label="Exit assessment"
          >
            <LogOut size={16} />
            Exit
          </button>
        </div>
      </header>

      {/* Exit Confirmation Modal */}
      <AnimatePresence>
        {showExitConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] flex items-center justify-center"
            onClick={() => setShowExitConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.15 }}
              className="bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#fef2f2] flex items-center justify-center">
                  <LogOut size={20} className="text-[#dc2626]" />
                </div>
                <div>
                  <h3 style={{ fontSize: "16px", fontWeight: 600 }}>Exit Assessment?</h3>
                  <p className="text-[#6b7280]" style={{ fontSize: "13px" }}>
                    Your progress will be saved.
                  </p>
                </div>
              </div>
              <p className="text-[#4b5563] mb-5" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                Are you sure you want to exit? You can return and resume from where you left off.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#e5e7eb] text-[#374151] hover:bg-[#f9fafb] transition-all cursor-pointer"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowExitConfirm(false);
                    onExit();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#dc2626] text-white hover:bg-[#b91c1c] transition-all cursor-pointer"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  Exit Assessment
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
