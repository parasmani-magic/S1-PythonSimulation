import { useState } from "react";
import { Send, CheckCircle2, AlertTriangle, Loader2, ArrowLeft, X, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type SubmitState = "hidden" | "disabled" | "ready" | "confirming" | "submitting" | "success" | "error";

interface SubmitBarProps {
  allComplete: boolean;
  totalSubtasks: number;
  completedSubtasks: number;
  onSubmitted?: () => void;
}

export function SubmitBar({ allComplete, totalSubtasks, completedSubtasks, onSubmitted }: SubmitBarProps) {
  const [state, setState] = useState<SubmitState>(allComplete ? "ready" : "disabled");
  const [showModal, setShowModal] = useState(false);
  const [modalState, setModalState] = useState<"confirm" | "submitting" | "success" | "error">("confirm");

  // Update state when allComplete changes
  const currentState = allComplete ? (state === "disabled" ? "ready" : state) : "disabled";

  const handleSubmitClick = () => {
    setShowModal(true);
    setModalState("confirm");
  };

  const handleConfirmSubmit = () => {
    setModalState("submitting");
    // Simulate submission
    setTimeout(() => {
      // 90% success for demo
      if (Math.random() > 0.1) {
        setModalState("success");
      } else {
        setModalState("error");
      }
    }, 2000);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalState("confirm");
  };

  const remaining = totalSubtasks - completedSubtasks;

  return (
    <>
      {/* Sticky bottom bar */}
      <div
        className="border-t border-[#e5e7eb] bg-white/90 backdrop-blur-md px-6 py-3 flex items-center justify-between"
        style={{ boxShadow: "0 -2px 8px rgba(0,0,0,0.04)" }}
      >
        <div className="flex items-center gap-3">
          {allComplete ? (
            <div className="flex items-center gap-2">
              <CheckCircle2 size={16} className="text-[#16a34a]" />
              <span className="text-[#16a34a]" style={{ fontSize: "13px", fontWeight: 500 }}>
                All tasks complete — ready to submit
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border-2 border-[#d1d5db] flex items-center justify-center">
                <span className="text-[#9ca3af]" style={{ fontSize: "8px", fontWeight: 700 }}>
                  {remaining}
                </span>
              </div>
              <span className="text-[#9ca3af]" style={{ fontSize: "13px" }}>
                {remaining} subtask{remaining !== 1 ? "s" : ""} remaining
              </span>
            </div>
          )}
        </div>

        <button
          onClick={handleSubmitClick}
          disabled={!allComplete}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl transition-all cursor-pointer ${
            allComplete
              ? "bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white shadow-md hover:shadow-lg hover:from-[#002a52] hover:to-[#004d8a] active:scale-[0.97]"
              : "bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed"
          }`}
          style={{ fontSize: "14px", fontWeight: 600 }}
          aria-label="Submit assessment"
        >
          <Send size={16} />
          Submit Assessment
        </button>
      </div>

      {/* Submission Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center"
            onClick={() => {
              if (modalState === "confirm") handleCloseModal();
            }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="submit-dialog-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {modalState === "confirm" && (
                <>
                  {/* Header */}
                  <div className="px-6 pt-6 pb-0 flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#003A70] to-[#0077c2] flex items-center justify-center shadow-sm">
                        <ShieldCheck size={22} className="text-white" />
                      </div>
                      <div>
                        <h3 id="submit-dialog-title" style={{ fontSize: "17px", fontWeight: 600 }} className="text-[#111827]">
                          Ready to submit assessment
                        </h3>
                        <p className="text-[#9ca3af]" style={{ fontSize: "12px" }}>
                          This action is final
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={handleCloseModal}
                      className="p-1.5 rounded-lg hover:bg-[#f3f4f6] text-[#9ca3af] hover:text-[#6b7280] transition-colors cursor-pointer"
                      aria-label="Close dialog"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="px-6 py-5">
                    <p className="text-[#4b5563] mb-4" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                      Before you proceed, confirm that:
                    </p>
                    <ul className="space-y-3 mb-5">
                      {[
                        "All required code cells have been executed",
                        "You have reviewed and finalized each task",
                        "You may return to any task to make changes before submitting",
                      ].map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle2 size={16} className="text-[#16a34a] mt-0.5 shrink-0" />
                          <span className="text-[#374151]" style={{ fontSize: "13.5px", lineHeight: 1.5 }}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div
                      className="bg-[#fffbeb] border border-[#fde68a] rounded-xl px-4 py-3 flex items-start gap-2.5"
                    >
                      <AlertTriangle size={16} className="text-[#d97706] mt-0.5 shrink-0" />
                      <p className="text-[#92400e]" style={{ fontSize: "13px", lineHeight: 1.5 }}>
                        Once submitted, the notebook cannot be edited.
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-6 pb-6 flex items-center justify-between gap-3">
                    <button
                      onClick={handleCloseModal}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f9fafb] transition-all cursor-pointer"
                      style={{ fontSize: "14px", fontWeight: 500 }}
                    >
                      <ArrowLeft size={16} />
                      Go back
                    </button>
                    <button
                      onClick={handleConfirmSubmit}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white shadow-md hover:shadow-lg hover:from-[#002a52] hover:to-[#004d8a] active:scale-[0.97] transition-all cursor-pointer"
                      style={{ fontSize: "14px", fontWeight: 600 }}
                    >
                      <Send size={16} />
                      Submit Assessment
                    </button>
                  </div>
                </>
              )}

              {modalState === "submitting" && (
                <div className="px-6 py-12 text-center">
                  <div className="w-16 h-16 rounded-full bg-[#eff6ff] mx-auto mb-4 flex items-center justify-center">
                    <Loader2 size={28} className="text-[#003A70] animate-spin" />
                  </div>
                  <h3 className="text-[#111827] mb-2" style={{ fontSize: "17px", fontWeight: 600 }}>
                    Submitting your assessment...
                  </h3>
                  <p className="text-[#6b7280]" style={{ fontSize: "13px" }}>
                    Please wait while we process your submission.
                  </p>
                </div>
              )}

              {modalState === "success" && (
                <div className="px-6 py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="w-16 h-16 rounded-full bg-[#dcfce7] mx-auto mb-4 flex items-center justify-center"
                  >
                    <CheckCircle2 size={32} className="text-[#16a34a]" />
                  </motion.div>
                  <h3 className="text-[#111827] mb-2" style={{ fontSize: "17px", fontWeight: 600 }}>
                    Assessment Submitted!
                  </h3>
                  <p className="text-[#6b7280] mb-6" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    Your assessment has been successfully submitted. You will receive confirmation shortly.
                  </p>
                  <button
                    onClick={() => {
                      handleCloseModal();
                      onSubmitted?.();
                    }}
                    className="px-6 py-2.5 rounded-xl bg-[#003A70] text-white hover:bg-[#002a52] transition-all cursor-pointer"
                    style={{ fontSize: "14px", fontWeight: 500 }}
                  >
                    Done
                  </button>
                </div>
              )}

              {modalState === "error" && (
                <div className="px-6 py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 12, stiffness: 200 }}
                    className="w-16 h-16 rounded-full bg-[#fef2f2] mx-auto mb-4 flex items-center justify-center"
                  >
                    <AlertTriangle size={28} className="text-[#dc2626]" />
                  </motion.div>
                  <h3 className="text-[#111827] mb-2" style={{ fontSize: "17px", fontWeight: 600 }}>
                    Submission Failed
                  </h3>
                  <p className="text-[#6b7280] mb-6" style={{ fontSize: "13px", lineHeight: 1.6 }}>
                    Something went wrong. Your work is saved — please try again.
                  </p>
                  <div className="flex gap-3 justify-center">
                    <button
                      onClick={handleCloseModal}
                      className="px-4 py-2.5 rounded-xl border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f9fafb] transition-all cursor-pointer"
                      style={{ fontSize: "14px", fontWeight: 500 }}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmSubmit}
                      className="px-5 py-2.5 rounded-xl bg-[#003A70] text-white hover:bg-[#002a52] transition-all cursor-pointer"
                      style={{ fontSize: "14px", fontWeight: 500 }}
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}