import { useState, useEffect, useRef, useCallback } from "react";
import { X, StickyNote, Check, Loader2, AlertTriangle, Cloud } from "lucide-react";
import { motion } from "motion/react";

type SaveStatus = "empty" | "unsaved" | "saving" | "saved" | "error";

interface NotesPanelProps {
  isOpen: boolean;
  onClose: () => void;
  notes: string;
  onNotesChange: (notes: string) => void;
}

export function NotesPanel({ isOpen, onClose, notes, onNotesChange }: NotesPanelProps) {
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(notes ? "saved" : "empty");
  const [lastSaved, setLastSaved] = useState<string>(notes);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const saveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Focus trap: focus textarea on open
  useEffect(() => {
    if (isOpen && textareaRef.current) {
      setTimeout(() => textareaRef.current?.focus(), 200);
    }
  }, [isOpen]);

  // Keyboard: Esc to close
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  // Auto-save with debounce
  const triggerAutoSave = useCallback(
    (value: string) => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
      setSaveStatus("unsaved");
      saveTimerRef.current = setTimeout(() => {
        setSaveStatus("saving");
        // Simulate save (replace with real persistence)
        setTimeout(() => {
          setLastSaved(value);
          setSaveStatus("saved");
        }, 400);
      }, 1000);
    },
    []
  );

  const handleChange = (value: string) => {
    onNotesChange(value);
    if (!value.trim()) {
      setSaveStatus("empty");
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    } else {
      triggerAutoSave(value);
    }
  };

  if (!isOpen) return null;

  const statusConfig: Record<SaveStatus, { icon: React.ReactNode; label: string; color: string }> = {
    empty: { icon: null, label: "", color: "" },
    unsaved: {
      icon: <div className="w-1.5 h-1.5 rounded-full bg-[#f59e0b]" />,
      label: "Unsaved changes",
      color: "text-[#f59e0b]",
    },
    saving: {
      icon: <Loader2 size={12} className="animate-spin text-[#6b7280]" />,
      label: "Saving...",
      color: "text-[#6b7280]",
    },
    saved: {
      icon: <Cloud size={12} className="text-[#16a34a]" />,
      label: "Saved",
      color: "text-[#16a34a]",
    },
    error: {
      icon: <AlertTriangle size={12} className="text-[#dc2626]" />,
      label: "Save failed",
      color: "text-[#dc2626]",
    },
  };

  const status = statusConfig[saveStatus];

  return (
    <motion.div
      ref={panelRef}
      initial={{ x: 340 }}
      animate={{ x: 0 }}
      exit={{ x: 340 }}
      transition={{ type: "spring", damping: 28, stiffness: 320 }}
      className="w-[340px] min-w-[340px] border-l border-[#e5e7eb] bg-white flex flex-col h-full"
      style={{ boxShadow: "-8px 0 24px rgba(0,0,0,0.06)" }}
      role="complementary"
      aria-label="Notes panel"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#e5e7eb] bg-[#fafbfc]">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-[#fffbeb] flex items-center justify-center">
            <StickyNote size={14} className="text-[#f59e0b]" />
          </div>
          <span className="text-[#1f2937]" style={{ fontSize: "14px", fontWeight: 600 }}>
            Notes
          </span>
        </div>
        <div className="flex items-center gap-3">
          {/* Save status indicator */}
          {saveStatus !== "empty" && (
            <div className={`flex items-center gap-1.5 ${status.color}`}>
              {status.icon}
              <span style={{ fontSize: "11px", fontWeight: 500 }}>{status.label}</span>
            </div>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#f3f4f6] text-[#9ca3af] hover:text-[#6b7280] transition-colors cursor-pointer"
            aria-label="Close notes panel"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="flex-1 p-4 flex flex-col">
        <textarea
          ref={textareaRef}
          value={notes}
          onChange={(e) => handleChange(e.target.value)}
          placeholder="Jot down your observations, calculations, or reminders here...&#10;&#10;Your notes are auto-saved as you type."
          className="w-full flex-1 resize-none bg-[#fafbfc] border border-[#e5e7eb] rounded-xl p-4 text-[#374151] placeholder:text-[#c4c9d4] outline-none focus:border-[#003A70]/30 focus:ring-2 focus:ring-[#003A70]/10 transition-all"
          style={{ fontSize: "13px", lineHeight: 1.75, fontFamily: "'Inter', sans-serif" }}
          aria-label="Assessment notes"
        />
        <p className="text-[#b0b5bf] mt-2 text-center" style={{ fontSize: "11px" }}>
          Notes are auto-saved and persist for this session
        </p>
      </div>
    </motion.div>
  );
}
