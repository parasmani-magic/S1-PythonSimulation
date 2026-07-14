import { useState } from "react";
import {
  StickyNote,
  LogOut,
  X,
  HelpCircle,
  ArrowLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderV2Props {
  onTutorialOpen: () => void;
  onNotesOpen: () => void;
  onExit: () => void;
}

export function HeaderV2({ onTutorialOpen, onNotesOpen, onExit }: HeaderV2Props) {
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  return (
    <>
      <header
        className="h-[52px] flex items-center justify-between px-4 relative z-50"
        style={{
          background: "linear-gradient(180deg, #0f1729 0%, #131d33 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.02)",
        }}
      >
        {/* Left: MFA Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-md flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #003A70 0%, #005ea6 100%)",
              boxShadow: "0 2px 6px rgba(0,58,112,0.4)",
            }}
          >
            <span
              className="text-white"
              style={{
                fontSize: "9.5px",
                fontWeight: 800,
                letterSpacing: "0.5px",
              }}
            >
              MFA
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="text-[#e2e8f0]"
              style={{ fontSize: "14px", fontWeight: 600 }}
            >
              MFA Institute
            </span>
            <div className="w-px h-4 bg-[#334155]" />
            <span
              className="text-[#64748b]"
              style={{ fontSize: "11.5px", fontWeight: 400 }}
            >
              Assessment Environment
            </span>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-0.5">
          <button
            onClick={onTutorialOpen}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#e2e8f0] transition-all cursor-pointer"
            style={{ fontSize: "12px", fontWeight: 500 }}
            aria-label="Open tutorial"
          >
            <HelpCircle size={14} />
            Tutorial
          </button>
          <button
            onClick={onNotesOpen}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#e2e8f0] transition-all cursor-pointer"
            style={{ fontSize: "12px", fontWeight: 500 }}
            aria-label="Open notes"
          >
            <StickyNote size={14} />
            Notes
          </button>
          <div className="w-px h-4 bg-[#334155] mx-1" />
          <button
            onClick={() => setShowExitConfirm(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#f87171] hover:bg-[#dc2626]/10 transition-all cursor-pointer"
            style={{ fontSize: "12px", fontWeight: 500 }}
            aria-label="Exit assessment"
          >
            <LogOut size={14} />
            Exit
          </button>
        </div>
      </header>

      {/* Gradient accent line under header */}
      <div
        className="h-[2px] relative z-50"
        style={{
          background:
            "linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)",
        }}
      />

      {/* Exit Confirmation Modal */}
      <AnimatePresence>
        {showExitConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center"
            onClick={() => setShowExitConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.15 }}
              className="bg-[#1e293b] rounded-2xl shadow-2xl p-6 max-w-sm w-full mx-4 border border-[#334155]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#dc2626]/10 flex items-center justify-center">
                  <LogOut size={20} className="text-[#f87171]" />
                </div>
                <div>
                  <h3
                    className="text-[#f1f5f9]"
                    style={{ fontSize: "16px", fontWeight: 600 }}
                  >
                    Exit Assessment?
                  </h3>
                  <p
                    className="text-[#64748b]"
                    style={{ fontSize: "13px" }}
                  >
                    Your progress will be saved.
                  </p>
                </div>
              </div>
              <p
                className="text-[#94a3b8] mb-5"
                style={{ fontSize: "14px", lineHeight: 1.6 }}
              >
                Are you sure you want to exit? You can return and resume from
                where you left off.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowExitConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#334155] text-[#94a3b8] hover:bg-[#334155]/50 transition-all cursor-pointer"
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
