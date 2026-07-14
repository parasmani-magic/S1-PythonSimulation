import { useState, useCallback, type ReactNode } from "react";
import {
  CheckCircle2,
  Code2,
  BookOpen,
  BarChart3,
  Lightbulb,
} from "lucide-react";

/* ═══════════════════════════════════════════════════
   DESIGN TOKENS
   ═══════════════════════════════════════════════════ */
export const tokens = {
  color: {
    surface: { page: "#f8f9fb", card: "#ffffff", cardHover: "#fafbfc" },
    text: { primary: "#111827", secondary: "#4b5563", muted: "#6b7280", helper: "#9ca3af", disabled: "#9ca3af" },
    accent: {
      navy: "#003A70", navyLight: "#005ea6",
      blue: "#2563eb", blueLight: "#eff6ff", blueBorder: "#bfdbfe",
      purple: "#7c3aed", purpleLight: "#f5f3ff", purpleBorder: "#ddd6fe",
      teal: "#0891b2", tealLight: "#ecfeff", tealBorder: "#a5f3fc",
      amber: "#d97706", amberLight: "#fffbeb", amberBorder: "#fde68a",
    },
    success: "#16a34a",
    successBg: "#f0fdf4",
    danger: "#dc2626",
    dangerBg: "#fef2f2",
    border: { light: "#e5e7eb", medium: "#d1d5db" },
    disabled: { bg: "#f3f4f6", text: "#9ca3af", border: "#e5e7eb" },
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 },
  radius: { sm: 8, md: 12, lg: 16, xl: 20 },
  elevation: {
    sm: "0 1px 2px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.02)",
    md: "0 2px 12px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.02)",
    lg: "0 4px 20px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.02)",
    xl: "0 8px 32px rgba(0,0,0,0.12)",
  },
  font: "'Inter', system-ui, sans-serif",
};

/* ═══════════════════════════════════════════════════
   SECTION DATA
   ═══════════════════════════════════════════════════ */
export interface SectionData {
  id: number;
  icon: ReactNode;
  title: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  content: ReactNode;
}

function Bullet({ color, children }: { color: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-2.5">
      <div className="w-1.5 h-1.5 rounded-full mt-[7px] shrink-0" style={{ backgroundColor: color }} />
      <span className="text-[#374151]" style={{ fontSize: "13px", lineHeight: 1.65 }}>{children}</span>
    </li>
  );
}

export const sectionData: SectionData[] = [
  {
    id: 1,
    icon: <Code2 size={18} />,
    title: "Skills Assessed",
    accentColor: tokens.color.accent.blue,
    accentBg: tokens.color.accent.blueLight,
    accentBorder: tokens.color.accent.blueBorder,
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          This assessment evaluates your ability to apply Python skills in an investment data analysis workflow. You will demonstrate the ability to:
        </p>
        <ul className="space-y-2">
          {["Interpret and manipulate Python data structures used in financial analysis",
            "Modify existing Python code to implement financial calculations",
            "Make defensible transformations of prices, rates, and returns",
            "Deploy accurate statistical tests and techniques",
            "Modify Python visualization code to adjust what data is displayed and how",
            "Interpret Python code output and identify errors or implausible results",
            "Draw analytical conclusions supported by Python-generated outputs",
          ].map((t, i) => <Bullet key={i} color="#2563eb">{t}</Bullet>)}
        </ul>
        <p className="text-[#9ca3af] mt-3 italic" style={{ fontSize: "12.5px" }}>
          Each task builds on the prior step to simulate a real-world analytical workflow.
        </p>
      </div>
    ),
  },
  {
    id: 2,
    icon: <BookOpen size={18} />,
    title: "Assessment Structure",
    accentColor: tokens.color.accent.purple,
    accentBg: tokens.color.accent.purpleLight,
    accentBorder: tokens.color.accent.purpleBorder,
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          You will complete five tasks sequentially within an interactive Python notebook. Each task involves modifying code, running cells, and writing brief analytical responses.
        </p>
        <ul className="space-y-2">
          {['Most of the code you need will be provided in the notebook. You will modify only designated sections marked with "TODO."',
            "Some tasks require written responses in markdown cells. Double-click the markdown cell to edit and press Shift+Enter when done.",
            "Run code cells after making changes to review your outputs before submitting.",
            "Your work will be saved automatically. You will be able to exit the notebook and later resume where you left off.",
            "All scoring takes place after final submission. No feedback is provided during the assessment.",
          ].map((t, i) => <Bullet key={i} color="#7c3aed">{t}</Bullet>)}
        </ul>
      </div>
    ),
  },
  {
    id: 3,
    icon: <BarChart3 size={18} />,
    title: "Evaluation Criteria",
    accentColor: tokens.color.accent.teal,
    accentBg: tokens.color.accent.tealLight,
    accentBorder: tokens.color.accent.tealBorder,
    content: (
      <div>
        <p className="text-[#4b5563] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.75 }}>
          Your performance is evaluated across three pillars:
        </p>
        <div className="space-y-2.5 mb-4">
          {[{ name: "Data Preparation and Integrity", pct: "39%", desc: "Detecting, correcting, and documenting data quality issues." },
            { name: "Applied Analysis and Visualization", pct: "44.5%", desc: "Accuracy and logical consistency of calculations, metrics, and charts." },
            { name: "Interpretation and Communication", pct: "16.5%", desc: "Clarity, evidence-based reasoning, and audience-appropriate conclusions." },
          ].map((p, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-[#f0fdfa] border border-[#ccfbf1]">
              <span className="text-[#0891b2] bg-[#0891b2]/10 px-2 py-0.5 rounded-md shrink-0" style={{ fontSize: "11px", fontWeight: 700 }}>{p.pct}</span>
              <div>
                <span className="text-[#111827] block" style={{ fontSize: "13px", fontWeight: 600 }}>{p.name}</span>
                <span className="text-[#6b7280]" style={{ fontSize: "12px", lineHeight: 1.5 }}>{p.desc}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="text-[#6b7280]" style={{ fontSize: "12.5px", lineHeight: 1.6 }}>
          You will receive one of two performance levels: <span className="text-[#059669]" style={{ fontWeight: 600 }}>Proficient</span> or <span className="text-[#d97706]" style={{ fontWeight: 600 }}>Emerging</span>. No numeric score is displayed. You will receive feedback on each pillar to guide further development.
        </p>
      </div>
    ),
  },
  {
    id: 4,
    icon: <Lightbulb size={18} />,
    title: "Keys to Success",
    accentColor: tokens.color.accent.amber,
    accentBg: tokens.color.accent.amberLight,
    accentBorder: tokens.color.accent.amberBorder,
    content: (
      <div>
        <div className="mb-4">
          <span className="text-[#111827] block mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>Working through the notebook:</span>
          <ul className="space-y-2">
            {["Work sequentially through each task. Each task builds on the previous one.",
              "Run your code after each change to review your outputs.",
              "Check that your results are logically consistent before submitting.",
            ].map((t, i) => <Bullet key={i} color="#d97706">{t}</Bullet>)}
          </ul>
        </div>
        <div>
          <span className="text-[#111827] block mb-2" style={{ fontSize: "13px", fontWeight: 600 }}>Writing your responses:</span>
          <ul className="space-y-2">
            {["Be clear and specific about what you observe.",
              "Reference outputs or results where relevant.",
              "Focus on reasoning and accuracy rather than length.",
            ].map((t, i) => <Bullet key={i} color="#d97706">{t}</Bullet>)}
          </ul>
        </div>
      </div>
    ),
  },
];

/* ═══════════════════════════════════════════════════
   SHARED HOOK
   ═══════════════════════════════════════════════════ */
export function useOverviewState() {
  const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set());
  const [visitedSections, setVisitedSections] = useState<Set<number>>(new Set());
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [launching, setLaunching] = useState(false);

  const allVisited = visitedSections.size >= 4;
  const visitedCount = visitedSections.size;

  const toggleSection = useCallback((id: number) => {
    setExpandedSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setVisitedSections((prev) => new Set(prev).add(id));
  }, []);

  return { expandedSections, visitedSections, showExitConfirm, setShowExitConfirm, launching, setLaunching, allVisited, visitedCount, toggleSection };
}

/* ═══════════════════════════════════════════════════
   SHARED HEADER
   ═══════════════════════════════════════════════════ */
import { LogOut } from "lucide-react";

export function AppHeader({ onExitClick }: { onExitClick: () => void }) {
  return (
    <>
      <header
        className="h-14 flex items-center justify-between px-5 bg-white relative z-50 shrink-0"
        style={{ borderBottom: "1px solid #e5e7eb", boxShadow: tokens.elevation.sm }}
      >
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #003A70 0%, #005ea6 100%)", boxShadow: "0 2px 6px rgba(0,58,112,0.3)" }}
          >
            <span className="text-white" style={{ fontSize: "10px", fontWeight: 800, letterSpacing: "0.5px" }}>MFA</span>
          </div>
          <span className="text-[#003A70] hidden sm:inline" style={{ fontSize: "14px", fontWeight: 600 }}>Lorem Ipsum</span>
        </div>
        <button
          onClick={onExitClick}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#6b7280] hover:bg-[#f3f4f6] hover:text-[#111827] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2"
          style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px" }}
          aria-label="Exit assessment"
        >
          <LogOut size={15} />
          Exit
        </button>
      </header>
      <div className="h-[2px] shrink-0" style={{ background: "linear-gradient(90deg, #003A70 0%, #2563eb 40%, #0ea5e9 70%, #003A70 100%)" }} />
    </>
  );
}

/* ═══════════════════════════════════════════════════
   SHARED EXIT MODAL
   ═══════════════════════════════════════════════════ */
import { motion, AnimatePresence } from "motion/react";

export function ExitModal({ show, onCancel, onConfirm }: { show: boolean; onCancel: () => void; onConfirm: () => void }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100] flex items-center justify-center"
          onClick={onCancel}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.15 }}
            className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4 border border-[#e5e7eb]"
            style={{ boxShadow: tokens.elevation.xl }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#fef2f2] flex items-center justify-center">
                <LogOut size={20} className="text-[#dc2626]" />
              </div>
              <div>
                <h3 className="text-[#111827]" style={{ fontSize: "16px", fontWeight: 600 }}>Exit Assessment?</h3>
                <p className="text-[#9ca3af]" style={{ fontSize: "13px" }}>You can return later to continue.</p>
              </div>
            </div>
            <div className="flex gap-3">
              <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl border border-[#e5e7eb] text-[#374151] hover:bg-[#f9fafb] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]" style={{ fontSize: "14px", fontWeight: 500 }}>Cancel</button>
              <button onClick={onConfirm} className="flex-1 py-2.5 rounded-xl bg-[#dc2626] text-white hover:bg-[#b91c1c] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#dc2626]" style={{ fontSize: "14px", fontWeight: 500 }}>Exit</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ═══════════════════════════════════════════════════
   SHARED PROGRESS BAR (segmented)
   ═══════════════════════════════════════════════════ */
export function ProgressBar({ visitedCount, allVisited }: { visitedCount: number; allVisited: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 flex gap-1.5">
        {[1, 2, 3, 4].map((id) => (
          <motion.div
            key={id}
            className="h-1.5 flex-1 rounded-full"
            animate={{ backgroundColor: id <= visitedCount ? "#2563eb" : "#e5e7eb" }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>
      <span className="text-[#9ca3af] shrink-0" style={{ fontSize: "12px", fontWeight: 500 }}>
        {allVisited ? (
          <span className="text-[#059669] flex items-center gap-1"><CheckCircle2 size={13} /> All reviewed</span>
        ) : (
          `${visitedCount} of 4 reviewed`
        )}
      </span>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   SHARED PROGRESS RING (for Option C)
   ═══════════════════════════════════════════════════ */
export function ProgressRing({ visitedCount, allVisited }: { visitedCount: number; allVisited: boolean }) {
  const pct = (visitedCount / 4) * 100;
  const r = 18;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-11 h-11">
        <svg className="w-11 h-11 -rotate-90" viewBox="0 0 44 44">
          <circle cx="22" cy="22" r={r} fill="none" stroke="#e5e7eb" strokeWidth="3" />
          <motion.circle
            cx="22" cy="22" r={r} fill="none" stroke={allVisited ? "#059669" : "#2563eb"}
            strokeWidth="3" strokeLinecap="round" strokeDasharray={c}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span style={{ fontSize: "11px", fontWeight: 700 }} className={allVisited ? "text-[#059669]" : "text-[#2563eb]"}>
            {visitedCount}/4
          </span>
        </div>
      </div>
      <span className="text-[#9ca3af]" style={{ fontSize: "12px", fontWeight: 500 }}>
        {allVisited ? (
          <span className="text-[#059669] flex items-center gap-1"><CheckCircle2 size={13} /> All reviewed</span>
        ) : "Review all sections to continue"}
      </span>
    </div>
  );
}
