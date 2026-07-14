import { useState, useEffect, useRef } from "react";
import {
  HelpCircle,
  LogOut,
  Info,
  TrendingUp,
  Award,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  X,
  ThumbsUp,
  Target,
  Sparkles,
  ArrowUpRight,
  Shield,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

type ResultLevel = "emerging" | "proficient";

interface PillarFeedback {
  id: number;
  title: string;
  rating: ResultLevel;
  wentWell: string[];
  focusNext: string[];
}

interface ResultsScreenProps {
  onExit: () => void;
  onRetake: () => void;
}

const pillarData: PillarFeedback[] = [
  {
    id: 1,
    title: "Data Preparation and Integrity",
    rating: "proficient",
    wentWell: [
      "You attempted to review the data and document your observations.",
      "Your response indicates initial awareness of potential input issues.",
      "Correct identification of missing value patterns across key columns.",
    ],
    focusNext: [
      "Improve clarity and structure in your documentation by explicitly stating: what you observed, what you changed, and why the issue affects return calculations or visualization accuracy.",
      "Avoid general statements that do not explain analytical impact.",
    ],
  },
  {
    id: 2,
    title: "Statistical Analysis and Interpretation",
    rating: "emerging",
    wentWell: [
      "You correctly applied the t-test methodology to compare group means.",
      "The correlation analysis approach was well-structured and systematic.",
    ],
    focusNext: [
      "Strengthen your interpretation of statistical results by connecting p-values and test statistics to practical financial significance.",
      "When presenting findings, clearly distinguish between statistical significance and practical relevance in the MFA context.",
      "Include confidence intervals alongside point estimates to provide a more complete picture.",
    ],
  },
  {
    id: 3,
    title: "Model Building and Evaluation",
    rating: "emerging",
    wentWell: [
      "You demonstrated understanding of the train/test split methodology.",
      "Feature importance analysis was correctly implemented and interpreted.",
    ],
    focusNext: [
      "Consider cross-validation techniques to provide more robust model evaluation metrics.",
      "Discuss model limitations and potential overfitting risks, especially given the feature set used.",
      "Connect model performance metrics (RMSE, R²) back to practical implications for candidate prediction accuracy.",
    ],
  },
];

const overallLevel: ResultLevel = "emerging";

const resultMessages: Record<ResultLevel, { heading: string; body: string }> = {
  emerging: {
    heading: "Emerging",
    body: "This was a solid effort. You demonstrated strengths in parts of the workflow, and there are specific areas to strengthen before retaking the assessment. Review the feedback below to focus on your next attempt.",
  },
  proficient: {
    heading: "Proficient",
    body: "Excellent work! You demonstrated strong competency across the assessment. Your analytical approach and documentation met the expected standards. Review the detailed feedback below for areas of continued growth.",
  },
};

function RatingBadge({
  rating,
  size = "sm",
}: {
  rating: ResultLevel;
  size?: "sm" | "md";
}) {
  const isSm = size === "sm";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${
        rating === "proficient"
          ? "bg-[#dcfce7] text-[#15803d]"
          : "bg-[#fff7ed] text-[#c2410c]"
      } ${isSm ? "px-2.5 py-0.5" : "px-3.5 py-1"}`}
      style={{ fontSize: isSm ? "11px" : "12.5px", fontWeight: 600 }}
      role="status"
      aria-label={`Rating: ${rating}`}
    >
      {rating === "proficient" ? (
        <Award size={isSm ? 12 : 14} />
      ) : (
        <TrendingUp size={isSm ? 12 : 14} />
      )}
      {rating.charAt(0).toUpperCase() + rating.slice(1)}
    </span>
  );
}

export function ResultsScreen({ onExit, onRetake }: ResultsScreenProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [showRetakeConfirm, setShowRetakeConfirm] = useState(false);
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const result = resultMessages[overallLevel];
  const activePillar = pillarData[activeTab];

  // Keyboard navigation for tabs (arrow keys)
  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = idx;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      next = (idx + 1) % pillarData.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      next = (idx - 1 + pillarData.length) % pillarData.length;
    }
    if (next !== idx) {
      setActiveTab(next);
      tabRefs.current[next]?.focus();
    }
  };

  const proficientCount = pillarData.filter(
    (p) => p.rating === "proficient"
  ).length;

  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{
        fontFamily: "'Inter', sans-serif",
        background: "linear-gradient(180deg, #f0f2f5 0%, #e8ebf0 100%)",
      }}
    >
      {/* ─── Header (dark, matching assessment V2) ─── */}
      <header
        className="h-[52px] flex items-center justify-between px-4 relative z-50"
        style={{
          background: "linear-gradient(180deg, #0f1729 0%, #131d33 100%)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          boxShadow:
            "0 1px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.02)",
        }}
      >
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
              style={{ fontSize: "9.5px", fontWeight: 800, letterSpacing: "0.5px" }}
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
              Assessment Results
            </span>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#94a3b8] hover:bg-[#1e293b] hover:text-[#e2e8f0] transition-all cursor-pointer"
            style={{ fontSize: "12px", fontWeight: 500 }}
          >
            <HelpCircle size={14} />
            Tutorial
          </button>
          <div className="w-px h-4 bg-[#334155] mx-1" />
          <button
            onClick={() => setShowExitConfirm(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-[#f87171] hover:bg-[#dc2626]/10 transition-all cursor-pointer"
            style={{ fontSize: "12px", fontWeight: 500 }}
          >
            <LogOut size={14} />
            Exit
          </button>
        </div>
      </header>
      <div
        className="h-[2px] relative z-50"
        style={{
          background:
            "linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)",
        }}
      />

      {/* ─── Main content: two-column scorecard layout ─── */}
      <main
        className="flex-1 overflow-y-auto"
        style={{ scrollbarWidth: "thin" }}
      >
        <div className="max-w-6xl mx-auto py-8 px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            {/* Page title */}
            <h1
              className="text-[#111827] mb-1"
              style={{ fontSize: "24px", fontWeight: 700 }}
            >
              Assessment Result
            </h1>
            <p
              className="text-[#6b7280] mb-5"
              style={{ fontSize: "13.5px", lineHeight: 1.6 }}
            >
              Level 1 Python for Financial Analysis: Applied Skills Simulation
            </p>

            {/* Info callout */}
            <div
              className="flex items-start gap-3 bg-[#eff6ff] border border-[#bfdbfe] rounded-xl px-4 py-3 mb-7"
              style={{ boxShadow: "0 1px 2px rgba(0,0,0,0.03)" }}
              role="note"
            >
              <Info size={16} className="text-[#2563eb] mt-0.5 shrink-0" />
              <p
                className="text-[#1e40af]"
                style={{ fontSize: "12.5px", lineHeight: 1.6 }}
              >
                Selected responses will be evaluated by an instructor, and
                feedback will be shared at a later date.
              </p>
            </div>

            {/* ─── Two-column layout ─── */}
            <div className="flex flex-col lg:flex-row gap-6">
              {/* ═══ LEFT COLUMN: Scorecard + Pillar nav ═══ */}
              <div className="lg:w-[320px] xl:w-[340px] shrink-0 flex flex-col gap-5">
                {/* Overall result scorecard */}
                <div
                  className="rounded-2xl overflow-hidden border border-[#e5e7eb]"
                  style={{
                    boxShadow:
                      "0 4px 16px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.03)",
                  }}
                >
                  {/* Top: result display */}
                  <div
                    className="relative px-5 py-6"
                    style={{
                      background:
                        overallLevel === "proficient"
                          ? "linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)"
                          : "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)",
                    }}
                  >
                    {/* Subtle pattern overlay */}
                    <div
                      className="absolute inset-0 opacity-5"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
                        backgroundSize: "20px 20px",
                      }}
                    />

                    <div className="relative">
                      <div className="flex items-center gap-2 mb-3">
                        <Shield size={14} className="text-white/60" />
                        <span
                          className="text-white/60 uppercase tracking-wider"
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                          }}
                        >
                          Overall Performance
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mb-3">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            type: "spring",
                            damping: 12,
                            stiffness: 200,
                            delay: 0.2,
                          }}
                          className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10"
                        >
                          {overallLevel === "proficient" ? (
                            <Award size={24} className="text-white" />
                          ) : (
                            <TrendingUp size={24} className="text-white" />
                          )}
                        </motion.div>
                        <div>
                          <h2
                            className="text-white"
                            style={{ fontSize: "26px", fontWeight: 700 }}
                          >
                            {result.heading}
                          </h2>
                        </div>
                      </div>

                      {/* Pillar summary dots */}
                      <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/10">
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#4ade80]" />
                          <span
                            className="text-white/70"
                            style={{ fontSize: "11px" }}
                          >
                            {proficientCount} Proficient
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-2 h-2 rounded-full bg-[#fbbf24]" />
                          <span
                            className="text-white/70"
                            style={{ fontSize: "11px" }}
                          >
                            {pillarData.length - proficientCount} Emerging
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bottom: guidance message */}
                  <div className="px-5 py-4 bg-white">
                    <p
                      className="text-[#4b5563]"
                      style={{ fontSize: "13px", lineHeight: 1.7 }}
                    >
                      {result.body}
                    </p>
                  </div>
                </div>

                {/* ─── Vertical pillar tabs (Gestalt: common region) ─── */}
                <div>
                  <span
                    className="text-[#9ca3af] uppercase tracking-widest mb-2.5 block px-1"
                    style={{ fontSize: "9.5px", fontWeight: 700 }}
                  >
                    Pillar Breakdown
                  </span>
                  <div
                    className="flex flex-col gap-1.5"
                    role="tablist"
                    aria-label="Feedback pillars"
                    aria-orientation="vertical"
                  >
                    {pillarData.map((pillar, idx) => {
                      const isActive = activeTab === idx;
                      return (
                        <motion.button
                          key={pillar.id}
                          ref={(el) => {
                            tabRefs.current[idx] = el;
                          }}
                          role="tab"
                          aria-selected={isActive}
                          aria-controls={`pillar-panel-${pillar.id}`}
                          id={`pillar-tab-${pillar.id}`}
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => setActiveTab(idx)}
                          onKeyDown={(e) => handleTabKeyDown(e, idx)}
                          whileHover={isActive ? {} : { x: 2 }}
                          className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all cursor-pointer border ${
                            isActive
                              ? "bg-white border-[#e0e4ea] shadow-md"
                              : "bg-white/50 border-transparent hover:bg-white hover:border-[#e5e7eb] hover:shadow-sm"
                          }`}
                          style={{
                            boxShadow: isActive
                              ? "0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)"
                              : undefined,
                          }}
                        >
                          {/* Pillar number */}
                          <div
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                              isActive
                                ? pillar.rating === "proficient"
                                  ? "bg-[#dcfce7]"
                                  : "bg-[#fff7ed]"
                                : "bg-[#f3f4f6]"
                            }`}
                          >
                            <span
                              style={{ fontSize: "12px", fontWeight: 700 }}
                              className={
                                isActive
                                  ? pillar.rating === "proficient"
                                    ? "text-[#15803d]"
                                    : "text-[#c2410c]"
                                  : "text-[#6b7280]"
                              }
                            >
                              {pillar.id}
                            </span>
                          </div>

                          <div className="flex-1 min-w-0">
                            <div
                              className={`truncate ${
                                isActive
                                  ? "text-[#111827]"
                                  : "text-[#6b7280]"
                              }`}
                              style={{
                                fontSize: "12.5px",
                                fontWeight: isActive ? 600 : 500,
                              }}
                            >
                              {pillar.title}
                            </div>
                            <div className="mt-1">
                              <RatingBadge rating={pillar.rating} size="sm" />
                            </div>
                          </div>

                          {isActive && (
                            <ChevronRight
                              size={14}
                              className="text-[#9ca3af] shrink-0"
                            />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* ─── Action buttons (stacked on left column) ─── */}
                <div className="flex flex-col gap-2.5 pt-2">
                  <motion.button
                    onClick={() => setShowRetakeConfirm(true)}
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white cursor-pointer transition-all"
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      boxShadow:
                        "0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.08)",
                    }}
                  >
                    <RotateCcw size={15} />
                    Retake Assessment
                  </motion.button>
                  <button
                    onClick={() => setShowExitConfirm(true)}
                    className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-[#e5e7eb] bg-white text-[#4b5563] hover:bg-[#f9fafb] hover:border-[#d1d5db] transition-all cursor-pointer"
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                    }}
                  >
                    <LogOut size={14} />
                    Exit
                  </button>
                </div>
              </div>

              {/* ═══ RIGHT COLUMN: Active pillar detail ═══ */}
              <div className="flex-1 min-w-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -8 }}
                    transition={{ duration: 0.2 }}
                    role="tabpanel"
                    id={`pillar-panel-${activePillar.id}`}
                    aria-labelledby={`pillar-tab-${activePillar.id}`}
                  >
                    {/* Pillar detail card */}
                    <div
                      className="bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden"
                      style={{
                        boxShadow:
                          "0 2px 12px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.01)",
                      }}
                    >
                      {/* Pillar header */}
                      <div className="px-6 py-5 border-b border-[#f0f1f3]">
                        <div className="flex items-center gap-3 mb-2">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              activePillar.rating === "proficient"
                                ? "bg-gradient-to-br from-[#dcfce7] to-[#bbf7d0]"
                                : "bg-gradient-to-br from-[#fff7ed] to-[#fed7aa]"
                            }`}
                            style={{
                              boxShadow:
                                activePillar.rating === "proficient"
                                  ? "0 2px 6px rgba(22,163,74,0.12)"
                                  : "0 2px 6px rgba(234,88,12,0.12)",
                            }}
                          >
                            <span
                              className={
                                activePillar.rating === "proficient"
                                  ? "text-[#15803d]"
                                  : "text-[#c2410c]"
                              }
                              style={{ fontSize: "14px", fontWeight: 800 }}
                            >
                              {activePillar.id}
                            </span>
                          </div>
                          <div>
                            <h3
                              className="text-[#111827]"
                              style={{
                                fontSize: "18px",
                                fontWeight: 600,
                              }}
                            >
                              Pillar {activePillar.id}:{" "}
                              {activePillar.title}
                            </h3>
                          </div>
                        </div>
                        <div className="ml-[52px]">
                          <RatingBadge
                            rating={activePillar.rating}
                            size="md"
                          />
                        </div>
                      </div>

                      {/* Feedback content: two stacked sections */}
                      <div className="p-6 space-y-5">
                        {/* What went well */}
                        <div
                          className="rounded-xl border border-[#bbf7d0] overflow-hidden"
                          style={{
                            boxShadow:
                              "0 1px 4px rgba(22,163,74,0.06)",
                          }}
                        >
                          <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#f0fdf4] to-[#dcfce7] border-b border-[#bbf7d0]">
                            <ThumbsUp size={14} className="text-[#16a34a]" />
                            <span
                              className="text-[#15803d]"
                              style={{
                                fontSize: "13px",
                                fontWeight: 600,
                              }}
                            >
                              What went well
                            </span>
                          </div>
                          <div className="px-4 py-3.5 bg-white">
                            <ul className="space-y-3">
                              {activePillar.wentWell.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5"
                                >
                                  <CheckCircle2
                                    size={14}
                                    className="text-[#16a34a] mt-0.5 shrink-0"
                                  />
                                  <span
                                    className="text-[#374151]"
                                    style={{
                                      fontSize: "13px",
                                      lineHeight: 1.65,
                                    }}
                                  >
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {/* What to focus on next */}
                        <div
                          className="rounded-xl border border-[#fed7aa] overflow-hidden"
                          style={{
                            boxShadow:
                              "0 1px 4px rgba(234,88,12,0.06)",
                          }}
                        >
                          <div className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#fff7ed] to-[#ffedd5] border-b border-[#fed7aa]">
                            <Target
                              size={14}
                              className="text-[#ea580c]"
                            />
                            <span
                              className="text-[#c2410c]"
                              style={{
                                fontSize: "13px",
                                fontWeight: 600,
                              }}
                            >
                              What to focus on next
                            </span>
                          </div>
                          <div className="px-4 py-3.5 bg-white">
                            <ul className="space-y-3">
                              {activePillar.focusNext.map((item, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5"
                                >
                                  <ArrowUpRight
                                    size={14}
                                    className="text-[#ea580c] mt-0.5 shrink-0"
                                  />
                                  <span
                                    className="text-[#374151]"
                                    style={{
                                      fontSize: "13px",
                                      lineHeight: 1.65,
                                    }}
                                  >
                                    {item}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* ─── Retake confirmation modal ─── */}
      <AnimatePresence>
        {showRetakeConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center"
            onClick={() => setShowRetakeConfirm(false)}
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
                <div className="w-10 h-10 rounded-full bg-[#003A70]/20 flex items-center justify-center">
                  <RotateCcw size={20} className="text-[#60a5fa]" />
                </div>
                <div>
                  <h3
                    className="text-[#f1f5f9]"
                    style={{ fontSize: "16px", fontWeight: 600 }}
                  >
                    Retake Assessment?
                  </h3>
                  <p
                    className="text-[#64748b]"
                    style={{ fontSize: "12px" }}
                  >
                    This will start a new attempt
                  </p>
                </div>
              </div>
              <p
                className="text-[#94a3b8] mb-5"
                style={{ fontSize: "14px", lineHeight: 1.6 }}
              >
                Starting a retake will open a new session with fresh code
                cells. Your previous submission and feedback will remain
                accessible.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowRetakeConfirm(false)}
                  className="flex-1 py-2.5 rounded-xl border border-[#334155] text-[#94a3b8] hover:bg-[#334155]/50 transition-all cursor-pointer"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowRetakeConfirm(false);
                    onRetake();
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[#003A70] text-white hover:bg-[#002a52] transition-all cursor-pointer"
                  style={{ fontSize: "14px", fontWeight: 500 }}
                >
                  Start Retake
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Exit confirmation modal ─── */}
      <AnimatePresence>
        {showExitConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center"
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
                <h3
                  className="text-[#f1f5f9]"
                  style={{ fontSize: "16px", fontWeight: 600 }}
                >
                  Exit Assessment?
                </h3>
              </div>
              <p
                className="text-[#94a3b8] mb-5"
                style={{ fontSize: "14px", lineHeight: 1.6 }}
              >
                Your results have been saved. You can return to view them
                anytime.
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
                  Exit
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
