/**
 * OPTION B — "Editorial Split Layout"
 *
 * Desktop: Two columns. Left (sticky ~360px) has welcome heading, intro,
 * vertical stepper with checkmarks, progress, and action buttons.
 * Right column is scrollable accordion content.
 *
 * Mobile: Collapses to single column — welcome + horizontal progress dots,
 * then accordion, then buttons at bottom.
 */
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  CheckCircle2,
  Rocket,
  HelpCircle,
  Lock,
  ArrowRight,
  GraduationCap,
  Circle,
} from "lucide-react";
import {
  tokens,
  sectionData,
  useOverviewState,
  AppHeader,
  ExitModal,
} from "./shared";

interface Props {
  onLaunch: () => void;
  onExit: () => void;
}

export function OptionB({ onLaunch, onExit }: Props) {
  const state = useOverviewState();
  const {
    expandedSections,
    visitedSections,
    showExitConfirm,
    setShowExitConfirm,
    launching,
    setLaunching,
    allVisited,
    visitedCount,
    toggleSection,
  } = state;

  const handleLaunch = () => {
    if (!allVisited) return;
    setLaunching(true);
    setTimeout(() => onLaunch(), 1200);
  };

  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ fontFamily: tokens.font, background: tokens.color.surface.page }}
    >
      <AppHeader onExitClick={() => setShowExitConfirm(true)} />

      {/* ─── Desktop: two-column / Mobile: single column ─── */}
      <div className="flex-1 flex overflow-hidden">
        {/* ═══ LEFT COLUMN (desktop only — sticky sidebar) ═══ */}
        <aside
          className="hidden lg:flex flex-col w-[360px] shrink-0 border-r border-[#e5e7eb] bg-gradient-to-b from-[#f0f4ff] to-[#f8f9fb] p-7 overflow-y-auto"
          style={{ scrollbarWidth: "thin" }}
        >
          {/* Welcome */}
          <div className="mb-8">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
              style={{ background: "linear-gradient(135deg, #003A70 0%, #2563eb 100%)", boxShadow: "0 4px 14px rgba(0,58,112,0.2)" }}
            >
              <GraduationCap size={22} className="text-white" />
            </div>
            <h1 className="text-[#111827] mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>
              Welcome to the assessment
            </h1>
            <p className="text-[#6b7280]" style={{ fontSize: "13px", lineHeight: 1.7 }}>
              Review the information on the right before you begin. Open each section to continue.
            </p>
          </div>

          {/* Vertical stepper */}
          <div className="flex-1 mb-8">
            <span className="text-[#9ca3af] uppercase tracking-widest mb-3 block" style={{ fontSize: "10px", fontWeight: 700 }}>
              Sections to review
            </span>
            <div className="flex flex-col gap-0.5">
              {sectionData.map((s) => {
                const visited = visitedSections.has(s.id);
                const expanded = expandedSections.has(s.id);
                return (
                  <button
                    key={s.id}
                    onClick={() => toggleSection(s.id)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] ${
                      expanded ? "bg-white shadow-sm border border-[#e5e7eb]" : "hover:bg-white/60"
                    }`}
                    style={{ minHeight: "44px" }}
                  >
                    {visited ? (
                      <CheckCircle2 size={18} className="text-[#22c55e] shrink-0" />
                    ) : (
                      <Circle size={18} className="text-[#d1d5db] shrink-0" />
                    )}
                    <span
                      className={expanded ? "text-[#111827]" : visited ? "text-[#374151]" : "text-[#6b7280]"}
                      style={{ fontSize: "13px", fontWeight: expanded ? 600 : 500 }}
                    >
                      {s.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Progress text */}
          <div className="mb-4">
            {!allVisited ? (
              <div className="flex items-center gap-2 text-[#9ca3af]">
                <Lock size={13} />
                <span style={{ fontSize: "12px", fontWeight: 500 }}>Review all sections to continue ({visitedCount}/4)</span>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="flex items-center gap-2 text-[#059669]">
                <CheckCircle2 size={14} />
                <span style={{ fontSize: "12.5px", fontWeight: 600 }}>You're ready to begin!</span>
              </motion.div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-col gap-2.5">
            <motion.button
              onClick={handleLaunch}
              disabled={!allVisited || launching}
              whileHover={allVisited && !launching ? { y: -1 } : {}}
              whileTap={allVisited && !launching ? { scale: 0.98 } : {}}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                allVisited
                  ? launching ? "bg-[#003A70] text-white cursor-wait" : "bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white hover:from-[#002a52] hover:to-[#004d8a] cursor-pointer"
                  : "bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed"
              } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2`}
              style={{ fontSize: "14px", fontWeight: 600, minHeight: "44px", boxShadow: allVisited ? "0 4px 14px rgba(0,58,112,0.2)" : "none" }}
              aria-disabled={!allVisited}
            >
              {launching ? (
                <><motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}><Rocket size={16} /></motion.div>Launching…</>
              ) : (
                <><Rocket size={16} />Launch Simulation<ArrowRight size={14} className="ml-0.5" /></>
              )}
            </motion.button>
            <button
              disabled={!allVisited}
              className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all ${
                allVisited ? "border-[#e5e7eb] text-[#4b5563] hover:bg-white cursor-pointer" : "border-[#e5e7eb] text-[#d1d5db] cursor-not-allowed"
              } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]`}
              style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px" }}
              aria-disabled={!allVisited}
            >
              <HelpCircle size={15} />
              Tutorial
            </button>
          </div>
        </aside>

        {/* ═══ RIGHT COLUMN / MAIN (scrollable) ═══ */}
        <main className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
          <div className="max-w-[680px] mx-auto py-8 lg:py-10 px-4 sm:px-6 lg:px-8">
            {/* Mobile-only welcome */}
            <div className="lg:hidden mb-6">
              <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
                <h1 className="text-[#111827] mb-2" style={{ fontSize: "22px", fontWeight: 700 }}>Welcome to the assessment</h1>
                <p className="text-[#6b7280] mb-4" style={{ fontSize: "13.5px", lineHeight: 1.7 }}>
                  This performance-based simulation evaluates how effectively you apply Python in an investment data analysis workflow. Review the sections below before you begin.
                </p>
                {/* Horizontal progress dots */}
                <div className="flex items-center gap-3 mb-1">
                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((id) => (
                      <motion.div
                        key={id}
                        className="w-2 h-2 rounded-full"
                        animate={{ backgroundColor: visitedSections.has(id) ? "#2563eb" : "#e5e7eb" }}
                        transition={{ duration: 0.3 }}
                      />
                    ))}
                  </div>
                  <span className="text-[#9ca3af]" style={{ fontSize: "12px", fontWeight: 500 }}>
                    {allVisited ? <span className="text-[#059669]">All reviewed ✓</span> : `${visitedCount}/4 reviewed`}
                  </span>
                </div>
              </motion.div>
            </div>

            {/* Desktop-only intro text on right */}
            <div className="hidden lg:block mb-7">
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-[#6b7280]" style={{ fontSize: "14px", lineHeight: 1.75 }}>
                This performance-based simulation evaluates how effectively you apply Python in an investment data analysis workflow. Review the information below before you begin. Select each section to learn more.
              </motion.p>
            </div>

            {/* ─── Accordion ─── */}
            <div className="flex flex-col gap-3">
              {sectionData.map((section, idx) => {
                const isExpanded = expandedSections.has(section.id);
                const isVisited = visitedSections.has(section.id);

                return (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
                    className="rounded-xl border overflow-hidden bg-white transition-colors"
                    style={{
                      borderColor: isExpanded ? section.accentBorder : "#e5e7eb",
                      boxShadow: isExpanded ? tokens.elevation.lg : tokens.elevation.sm,
                    }}
                  >
                    <button
                      onClick={() => toggleSection(section.id)}
                      className="w-full flex items-center gap-3.5 px-5 py-4 text-left cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-inset"
                      aria-expanded={isExpanded}
                      aria-controls={`b-panel-${section.id}`}
                      id={`b-header-${section.id}`}
                      style={{ minHeight: "56px" }}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors"
                        style={{
                          background: isExpanded || isVisited ? section.accentBg : "#f3f4f6",
                          color: isExpanded || isVisited ? section.accentColor : "#9ca3af",
                        }}
                      >
                        {section.icon}
                      </div>
                      <span
                        className={`flex-1 truncate ${isExpanded ? "text-[#111827]" : "text-[#374151]"}`}
                        style={{ fontSize: "14.5px", fontWeight: isExpanded ? 600 : 500 }}
                      >
                        {section.title}
                      </span>
                      <div className="flex items-center gap-2.5 shrink-0">
                        {isVisited && !isExpanded && <CheckCircle2 size={15} className="text-[#22c55e]" />}
                        <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown size={16} className={isExpanded ? "text-[#6b7280]" : "text-[#d1d5db] group-hover:text-[#9ca3af]"} />
                        </motion.div>
                      </div>
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          id={`b-panel-${section.id}`}
                          role="region"
                          aria-labelledby={`b-header-${section.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="px-5 pb-5 ml-[50px]" style={{ borderTop: `1px solid ${section.accentBorder}60` }}>
                            <div className="pt-4">{section.content}</div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile-only footer buttons */}
            <div className="lg:hidden mt-8">
              <div className="bg-white rounded-2xl border border-[#e5e7eb] px-5 py-5" style={{ boxShadow: tokens.elevation.md }}>
                <div className="flex items-center justify-center gap-2 mb-4">
                  {!allVisited ? (
                    <div className="flex items-center gap-2 text-[#9ca3af]">
                      <Lock size={13} />
                      <span style={{ fontSize: "12.5px", fontWeight: 500 }}>Review all sections ({visitedCount}/4)</span>
                    </div>
                  ) : (
                    <span className="text-[#059669] flex items-center gap-1.5" style={{ fontSize: "12.5px", fontWeight: 600 }}>
                      <CheckCircle2 size={14} /> Ready to begin
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-2.5">
                  <motion.button
                    onClick={handleLaunch}
                    disabled={!allVisited || launching}
                    whileTap={allVisited ? { scale: 0.98 } : {}}
                    className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl transition-all ${
                      allVisited
                        ? launching ? "bg-[#003A70] text-white cursor-wait" : "bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white cursor-pointer"
                        : "bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed"
                    } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]`}
                    style={{ fontSize: "14px", fontWeight: 600, minHeight: "44px", boxShadow: allVisited ? "0 4px 14px rgba(0,58,112,0.2)" : "none" }}
                    aria-disabled={!allVisited}
                  >
                    {launching ? "Launching…" : <><Rocket size={16} />Launch Simulation</>}
                  </motion.button>
                  <button
                    disabled={!allVisited}
                    className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border transition-all ${
                      allVisited ? "border-[#e5e7eb] text-[#4b5563] cursor-pointer" : "border-[#e5e7eb] text-[#d1d5db] cursor-not-allowed"
                    } focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]`}
                    style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px" }}
                    aria-disabled={!allVisited}
                  >
                    <HelpCircle size={15} />Tutorial
                  </button>
                </div>
              </div>
            </div>

            <div className="h-10" />
          </div>
        </main>
      </div>

      <ExitModal show={showExitConfirm} onCancel={() => setShowExitConfirm(false)} onConfirm={() => { setShowExitConfirm(false); onExit(); }} />
    </div>
  );
}
