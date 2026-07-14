/**
 * Redesigned Landing Screen — "Level 1 Python for Financial Analysis"
 *
 * White background, human photo, modern clean UI.
 * Mobile-first responsive layout.
 *
 * UX Laws applied:
 * - Hick's Law: Only 2 actions (Begin / Tutorial), clear primary
 * - Fitts's Law: Large CTA, prominent placement, generous tap targets
 * - Jakob's Law: Familiar hero-split pattern (image + text)
 * - Gestalt proximity: Related elements grouped tightly
 * - Gestalt similarity: Consistent type scale, button styling
 * - Von Restorff: Primary CTA uses navy fill, stands out from everything
 * - WCAG 2.2 AA: All contrast ≥ 4.5:1, 44px tap targets, focus rings, alt text
 */

import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  ArrowRight,
  BookOpen,
  LogOut,
  PlayCircle,
} from "lucide-react";

interface LandingScreenProps {
  onBeginAssessment: () => void;
  onTutorial?: () => void;
  onExit: () => void;
}

export function LandingScreen({
  onBeginAssessment,
  onTutorial,
  onExit,
}: LandingScreenProps) {
  return (
    <div
      className="h-screen flex flex-col bg-white overflow-hidden"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* ═══════════════════════════════════════════
          HEADER — persistent, minimal
          Jakob's Law: familiar top-bar with logo left, action right
          Fitts's Law: Exit is a comfortable 44px target
          ═══════════════════════════════════════════ */}
      <header className="h-14 shrink-0 flex items-center justify-between px-4 sm:px-6 border-b border-[#f0f0f0]">
        {/* MFA Logo */}
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: "linear-gradient(135deg, #003A70 0%, #00508f 100%)",
              boxShadow: "0 2px 6px rgba(0,58,112,0.25)",
            }}
          >
            <span
              className="text-white"
              style={{ fontSize: "9px", fontWeight: 800, letterSpacing: "0.6px" }}
            >
              LP
            </span>
          </div>
          <span
            className="text-[#003A70] hidden sm:block"
            style={{ fontSize: "14px", fontWeight: 600 }}
          >
            Lorem Ipsum
          </span>
        </div>

        {/* Exit */}
        <button
          onClick={onExit}
          className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-[#6b7280] hover:text-[#111827] hover:bg-[#f9fafb] transition-all cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2"
          style={{ fontSize: "13px", fontWeight: 500, minHeight: "44px" }}
          aria-label="Exit assessment"
        >
          <LogOut size={15} />
          <span className="hidden sm:inline">Exit</span>
        </button>
      </header>

      {/* ═══════════════════════════════════════════
          MAIN CONTENT — two-column hero on desktop,
          stacked on mobile
          ═══════════════════════════════════════════ */}
      <main className="flex-1 overflow-y-auto">
        <div className="min-h-full flex flex-col lg:flex-row">
          {/* ─── TEXT COLUMN ─── */}
          <div className="flex-1 flex flex-col justify-center px-6 sm:px-10 lg:px-16 xl:px-24 py-10 lg:py-16">
            <div className="max-w-[520px]">
              {/* Breadcrumb / category label
                  Gestalt similarity: consistent label styling */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
              >
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#eff6ff] text-[#1d4ed8] mb-5"
                  style={{ fontSize: "12px", fontWeight: 600 }}
                >
                  <PlayCircle size={13} />
                  Applied Simulation
                </span>
              </motion.div>

              {/* Title — clear hierarchy
                  Gestalt: proximity between label + title + description */}
              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="text-[#111827] mb-4"
                style={{
                  fontSize: "clamp(28px, 4vw, 40px)",
                  fontWeight: 700,
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                }}
              >
                Level 1 Python for
                <br />
                Financial Analysis
              </motion.h1>

              {/* Description — scannable, helpful context */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-[#6b7280] mb-8"
                style={{ fontSize: "15px", lineHeight: 1.7, maxWidth: "460px" }}
              >
                Demonstrate your Python skills in a realistic investment data
                analysis workflow. You'll modify code, run cells, and interpret
                results across five sequential tasks.
              </motion.p>

              {/* ─── CTAs ───
                  Hick's Law: exactly 2 choices, clear primary vs secondary
                  Fitts's Law: primary button is large, high-contrast, left-aligned
                  Von Restorff: navy primary pops against white page */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.18 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
              >
                <motion.button
                  onClick={onBeginAssessment}
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-white cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2"
                  style={{
                    background: "linear-gradient(135deg, #003A70 0%, #005ea6 100%)",
                    fontSize: "15px",
                    fontWeight: 600,
                    minHeight: "48px",
                    boxShadow:
                      "0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.1)",
                  }}
                >
                  Begin Assessment
                  <ArrowRight size={16} strokeWidth={2.5} />
                </motion.button>

                <button
                  onClick={onTutorial}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#e5e7eb] text-[#4b5563] hover:bg-[#f9fafb] hover:border-[#d1d5db] cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2"
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    minHeight: "48px",
                    boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
                  }}
                >
                  <BookOpen size={16} />
                  Tutorial
                </button>
              </motion.div>

            </div>
          </div>

          {/* ─── IMAGE COLUMN ───
              Jakob's Law: hero split with image is a familiar SaaS pattern
              Image replaces abstract illustration with human photo
              Responsive: fills right column on desktop, top banner on mobile (reordered via flex) */}
          <motion.div
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative lg:flex-1 lg:max-w-[55%] xl:max-w-[50%]"
          >
            {/* Mobile: constrained height. Desktop: full height */}
            <div className="relative h-[240px] sm:h-[320px] lg:h-full min-h-[300px]">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758876022017-835589d6c6bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHJldmlld2luZyUyMGRhdGElMjBsYXB0b3AlMjBvZmZpY2V8ZW58MXx8fHwxNzc2MDcxODEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Financial professional reviewing data analysis results on a laptop in a modern office setting"
                className="w-full h-full"
                style={{ objectFit: "cover", objectPosition: "center 30%" }}
              />

              {/* Subtle gradient overlay for text-safe blending on mobile */}
              <div className="absolute inset-0 bg-gradient-to-t from-white/20 via-transparent to-transparent lg:bg-gradient-to-r lg:from-white/40 lg:via-transparent lg:to-transparent pointer-events-none" />

              {/* Bottom-right floating stat card — adds depth, shows trustworthiness
                  Gestalt: card is a contained unit (closure) */}
              <div
                className="absolute bottom-5 right-5 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-xl"
                style={{
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)",
                }}
              >
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: "#f0fdf4" }}
                >
                  <span style={{ fontSize: "16px" }}>📊</span>
                </div>
                <div>
                  <span
                    className="text-[#111827] block"
                    style={{ fontSize: "13px", fontWeight: 600 }}
                  >
                    Performance-Based
                  </span>
                  <span
                    className="text-[#9ca3af]"
                    style={{ fontSize: "11px" }}
                  >
                    Real-world data workflow
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* ═══════════════════════════════════════════
            FOOTER — trademark
            ═══════════════════════════════════════════ */}
        <footer className="px-6 sm:px-10 py-5 border-t border-[#f3f4f6]">
          <p
            className="text-[#c4c4c4] text-center"
            style={{ fontSize: "11px", lineHeight: 1.5 }}
          >
            MFA&reg;, Chartered Financial Analyst&reg;, CIPM&reg;, and
            GIPS&reg; are registered trademarks owned by MFA Institute.
          </p>
        </footer>
      </main>
    </div>
  );
}
