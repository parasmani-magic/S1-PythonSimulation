# Consolidated Conditional Features & Show/Hide Logic

## Purpose
This document consolidates all conditional rendering, show/hide logic, and responsive visibility rules across all screens in the MFA Assessment application. Each condition specifies the boolean expression, affected elements, and behavior.

---

## Landing Screen (`LandingScreen`)

### 1. MFA Institute Text (Header)
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **Element**: Text "MFA Institute" next to logo
- **Tailwind**: `className="hidden sm:block"`
- **When true**: Shows "MFA Institute" text next to logo
- **When false**: Hides text, shows only logo badge

### 2. Exit Button Text
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **Element**: Text "Exit" in exit button
- **Tailwind**: `<span className="hidden sm:inline">Exit</span>`
- **When true**: Shows "Exit" text with LogOut icon
- **When false**: Shows only LogOut icon

### 3. Floating Stat Card (Hero Image)
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **Element**: "Performance-Based" floating card overlay on hero image
- **Tailwind**: `className="hidden sm:flex"`
- **When true**: Shows floating card overlay on image bottom-right
- **When false**: Hides card completely

### 4. Two-Column Layout
- **Condition**: `viewport width >= 1024px` (lg breakpoint)
- **Element**: Hero section layout orientation
- **Tailwind**: `className="flex flex-col lg:flex-row"`
- **When true**: Displays text and image side-by-side (flex-row)
- **When false**: Stacks text above image (flex-col)

### 5. Hero Image Size
- **Condition**: Multiple breakpoints
- **Element**: Hero image container height
- **When `viewport < 640px`**: `h-[240px]`
- **When `640px <= viewport < 1024px`**: `h-[320px]`
- **When `viewport >= 1024px`**: `h-full` with `min-h-[300px]`, fills right column

---

## Scenario Overview (`ScenarioOverview` → `OptionB`)

### 1. Desktop Sidebar
- **Condition**: `viewport width >= 1024px` (lg breakpoint)
- **Element**: Sticky left sidebar with vertical stepper, welcome message, progress text, action buttons
- **Implementation**: CSS media query or conditional rendering
- **When true**: Shows sticky left sidebar (360px width)
- **When false**: Hides sidebar completely

### 2. Mobile Welcome Header & Bottom Card
- **Condition**: `viewport width < 1024px`
- **Element**: Mobile-specific welcome header at top and sticky bottom card with buttons
- **Implementation**: Inverse of desktop sidebar condition
- **When true**: Shows mobile welcome header at top and sticky bottom card
- **When false**: Hides mobile-specific elements

### 3. Section Visited Checkmark (Stepper)
- **Condition**: `visitedSections.has(section.id)`
- **Element**: Icon in stepper/navigation for each section
- **When true**: Shows green CheckCircle2 icon
- **When false**: Shows gray Circle icon

**Code Example**:
```typescript
{visitedSections.has(section.id) ? (
  <CheckCircle2 size={18} className="text-[#16a34a]" />
) : (
  <Circle size={18} className="text-[#9ca3af]" />
)}
```

### 4. Section Expanded State
- **Condition**: `expandedSections.has(section.id)`
- **Element**: Accordion section card
- **When true**:
  - Content panel visible (height: auto)
  - Chevron rotated 180°
  - Border changes to section accent color
  - Tab has active styling
- **When false**:
  - Content panel hidden (height: 0)
  - Chevron points down
  - Border transparent/gray
  - Tab has inactive styling

**Code Example**:
```typescript
const isExpanded = expandedSections.has(section.id);

// Chevron rotation
<motion.div animate={{ rotate: isExpanded ? 180 : 0 }} />

// Content visibility
{isExpanded && (
  <motion.div
    initial={{ height: 0, opacity: 0 }}
    animate={{ height: "auto", opacity: 1 }}
  >
    {section.content}
  </motion.div>
)}
```

### 5. Launch Button Enabled
- **Condition**: `allVisited === true` (computed from `visitedSections.size >= 4`)
- **Element**: "Launch Simulation" button
- **When true**:
  - Button background: gradient (`from-[#003A70] to-[#005ea6]`)
  - Button cursor: pointer
  - Button hover/tap animations enabled
  - Shows "You're ready to begin!" message
  - onClick handler executes
- **When false**:
  - Button background: gray (`#e5e7eb`)
  - Button cursor: not-allowed
  - Button disabled (no hover effects)
  - Shows "Review all sections to continue (X/4)" message with Lock icon
  - onClick handler returns early (guard clause)

**Code Example**:
```typescript
const allVisited = visitedSections.size >= 4;

const handleLaunch = () => {
  if (!allVisited) return;  // Guard clause
  setLaunching(true);
  setTimeout(() => onLaunch(), 1200);
};
```

### 6. Tutorial Button Enabled
- **Condition**: `allVisited === true`
- **Element**: "Tutorial" button
- **When true**: Button enabled with normal colors
- **When false**: Button disabled with gray colors

### 7. Launching State
- **Condition**: `launching === true`
- **Element**: Launch button appearance and behavior
- **When true**:
  - Button text: "Launching…"
  - Rocket icon spinning (360deg continuous rotation)
  - Button cursor: wait
  - Button background: solid navy
  - Hover effects disabled
- **When false**: Normal button state

**Code Example**:
```typescript
{launching ? (
  <>
    <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
      <Rocket size={16} />
    </motion.div>
    Launching…
  </>
) : (
  <>
    <Rocket size={16} />
    Launch Simulation
  </>
)}
```

### 8. Exit Confirmation Modal
- **Condition**: `showExitConfirm === true`
- **Element**: Modal overlay and dialog
- **When true**: Modal overlay and dialog visible with animation
- **When false**: Modal hidden

**Code Example**:
```typescript
<AnimatePresence>
  {showExitConfirm && (
    <ExitModal 
      onConfirm={onExit}
      onCancel={() => setShowExitConfirm(false)}
    />
  )}
</AnimatePresence>
```

### 9. Progress Message
- **Condition**: `allVisited === true`
- **Element**: Progress feedback text
- **When true**: Shows green checkmark + "You're ready to begin!" or "All reviewed"
- **When false**: Shows "X of 4 reviewed" or "Review all sections (X/4)"

**Code Example**:
```typescript
{allVisited ? (
  <div className="flex items-center gap-2 text-[#16a34a]">
    <CheckCircle2 size={16} />
    <span>All reviewed</span>
  </div>
) : (
  <div className="flex items-center gap-2 text-[#6b7280]">
    <Lock size={16} />
    <span>Review all sections ({visitedSections.size}/4)</span>
  </div>
)}
```

### 10. "MFA Institute" Text (AppHeader)
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **Element**: Full "MFA Institute" text next to logo in AppHeader
- **When true**: Shows full "MFA Institute" text
- **When false**: Hides text, shows only logo

---

## Assessment Environment (`App.tsx` → Assessment Components)

### 1. Screen Router
- **Condition**: `currentScreen === "landing" | "scenario" | "assessment" | "results"`
- **Element**: Entire screen component
- **Implementation**:
```typescript
if (currentScreen === "landing") return <LandingScreen />;
if (currentScreen === "scenario") return <ScenarioOverview />;
if (currentScreen === "results") return <ResultsScreen />;
// else render assessment environment
```

### 2. Overview Drawer Visibility
- **Condition**: `overviewOpen === true`
- **Element**: Left-side drawer with assessment instructions
- **When true**: Drawer slides in from left (360px width)
- **When false**: Drawer hidden off-screen

**Code Example**:
```typescript
<AnimatePresence>
  {overviewOpen && (
    <OverviewDrawer
      isOpen={overviewOpen}
      onClose={() => setOverviewOpen(false)}
      triggerRef={overviewTriggerRef}
    />
  )}
</AnimatePresence>
```

### 3. Notes Panel Visibility
- **Condition**: `notesOpen === true`
- **Element**: Right-side notes panel (340px width)
- **When true**: Panel slides in from right
- **When false**: Panel hidden off-screen

**Code Example**:
```typescript
<AnimatePresence>
  {notesOpen && (
    <NotesPanel
      isOpen={notesOpen}
      onClose={() => setNotesOpen(false)}
      notes={notes}
      onNotesChange={setNotes}
    />
  )}
</AnimatePresence>
```

### 4. Tutorial Overlay Visibility
- **Condition**: `tutorialOpen === true`
- **Element**: Full-screen tutorial overlay with slides
- **When true**: Overlay visible with backdrop blur and modal
- **When false**: Overlay hidden

**Code Example**:
```typescript
<AnimatePresence>
  {tutorialOpen && (
    <TutorialOverlay
      isOpen={tutorialOpen}
      onClose={() => setTutorialOpen(false)}
    />
  )}
</AnimatePresence>
```

### 5. Active Task Panel Display
- **Condition**: `activeTask !== null` (derived from `tasks.find(t => t.id === activeTaskId)`)
- **Element**: Main content area showing task panel
- **When true**: Shows TaskPanelV2 with active task content
- **When false**: Shows placeholder message "Select a task from the sidebar to begin"

**Code Example**:
```typescript
{activeTask ? (
  <TaskPanelV2 task={activeTask} />
) : (
  <div>Select a task from the sidebar to begin</div>
)}
```

### 6. Task Expansion in Sidebar
- **Condition**: `expandedTasks.has(task.id)`
- **Element**: Task's subtask list in sidebar
- **When true**: Subtasks visible, chevron rotated
- **When false**: Subtasks hidden, chevron down

**Code Example**:
```typescript
const isExpanded = expandedTasks.has(task.id);

<motion.div animate={{ rotate: isExpanded ? 180 : 0 }}>
  <ChevronDown />
</motion.div>

{isExpanded && (
  <div className="subtasks-list">
    {task.subtasks.map(subtask => ...)}
  </div>
)}
```

### 7. Submit Button State
- **Condition**: `allComplete === true` (computed from `completedSubtasks === totalSubtasks`)
- **Element**: Submit button in SubmitBar
- **When true**:
  - Button enabled
  - Shows success styling (green accent)
  - Shows "Submit Assessment" with enabled state
  - onClick opens submit confirmation modal
- **When false**:
  - Button disabled
  - Shows gray styling
  - Shows progress text "X/Y complete"
  - onClick does nothing

**Code Example**:
```typescript
const allComplete = completedSubtasks === totalSubtasks;

<button
  onClick={allComplete ? handleSubmitClick : undefined}
  disabled={!allComplete}
  className={allComplete ? "bg-[#16a34a]" : "bg-[#e5e7eb]"}
>
  {allComplete ? "Submit Assessment" : `${completedSubtasks}/${totalSubtasks} complete`}
</button>
```

### 8. Subtask Status Badge
- **Condition**: `subtask.status === "idle" | "running" | "success" | "error"`
- **Element**: Status badge in subtask block header
- **Implementation**: Switch on status value
```typescript
const statusConfig = {
  idle: { bg: "#f3f4f6", text: "#6b7280", label: "Ready" },
  running: { bg: "#dbeafe", text: "#1e40af", label: "Running" },
  success: { bg: "#dcfce7", text: "#15803d", label: "Success" },
  error: { bg: "#fee2e2", text: "#dc2626", label: "Error" },
};

const config = statusConfig[subtask.status];
```

### 9. Modified Badge (Subtask)
- **Condition**: `subtask.code !== subtask.originalCode`
- **Element**: "Modified" badge in subtask block header
- **When true**: Shows orange "Modified" badge
- **When false**: Badge hidden

**Code Example**:
```typescript
{subtask.code !== originalCode && (
  <span className="px-2 py-0.5 rounded-full bg-[#fff7ed] text-[#ea580c]">
    Modified
  </span>
)}
```

### 10. Output Panel Collapsed State
- **Condition**: `isOutputCollapsed === true` (local component state)
- **Element**: Output content in subtask block
- **When true**: Output content hidden, chevron points down
- **When false**: Output content visible, chevron points up

**Code Example**:
```typescript
<button onClick={() => setIsOutputCollapsed(!isOutputCollapsed)}>
  <ChevronDown className={isOutputCollapsed ? "" : "rotate-180"} />
</button>

{!isOutputCollapsed && (
  <div className="output-content">
    {subtask.output}
  </div>
)}
```

### 11. Notes Save Status
- **Condition**: `saveStatus === "empty" | "unsaved" | "saving" | "saved" | "error"`
- **Element**: Save status indicator in NotesPanel
- **Implementation**:
```typescript
const statusMessages = {
  empty: "No notes yet",
  unsaved: "Unsaved changes",
  saving: "Saving...",
  saved: "All changes saved",
  error: "Failed to save",
};

const statusIcons = {
  empty: <Edit3 />,
  unsaved: <AlertCircle className="text-amber-500" />,
  saving: <Loader2 className="animate-spin" />,
  saved: <Check className="text-green-600" />,
  error: <AlertCircle className="text-red-500" />,
};
```

---

## Results Screen (`ResultsScreen`)

### 1. Active Tab Panel
- **Condition**: `activeTab === idx` (0, 1, or 2)
- **Element**: Tab button styling and panel content
- **When true (tab is active)**:
  - Tab background: white with border and shadow
  - Tab text: dark (#111827)
  - Tab shows ChevronRight icon
  - Tab aria-selected: true
  - Tab tabIndex: 0
  - Panel content visible
- **When false (tab is inactive)**:
  - Tab background: white/50 with transparent border
  - Tab text: gray (#6b7280)
  - Tab hides ChevronRight icon
  - Tab aria-selected: false
  - Tab tabIndex: -1
  - Panel content hidden

**Code Example**:
```typescript
const isActive = activeTab === idx;

<button
  role="tab"
  aria-selected={isActive}
  tabIndex={isActive ? 0 : -1}
  className={isActive 
    ? "bg-white border-[#e0e4ea] shadow-md" 
    : "bg-white/50 border-transparent"
  }
>
  {/* content */}
  {isActive && <ChevronRight />}
</button>

<AnimatePresence mode="wait">
  {activeTab === idx && (
    <motion.div key={activeTab}>
      {/* panel content */}
    </motion.div>
  )}
</AnimatePresence>
```

### 2. Overall Performance Level
- **Condition**: `overallLevel === "proficient" | "emerging"`
- **Element**: Multiple elements across results card
- **When "proficient"**:
  - Scorecard gradient: green gradient (`#065f46 → #047857 → #059669`)
  - Icon: Award icon
  - Heading: "Proficient"
  - Body message: proficient success message
  - Badge: green background with Award icon
- **When "emerging"**:
  - Scorecard gradient: orange gradient (`#7c2d12 → #c2410c → #ea580c`)
  - Icon: TrendingUp icon
  - Heading: "Emerging"
  - Body message: emerging guidance message
  - Badge: orange background with TrendingUp icon

**Code Example**:
```typescript
const resultMessages = {
  emerging: {
    heading: "Emerging",
    body: "This was a solid effort. Review feedback to strengthen before retaking.",
  },
  proficient: {
    heading: "Proficient",
    body: "Excellent work! Strong competency demonstrated.",
  },
};

const result = resultMessages[overallLevel];

<div
  style={{
    background:
      overallLevel === "proficient"
        ? "linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)"
        : "linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)",
  }}
>
  {overallLevel === "proficient" ? <Award /> : <TrendingUp />}
  <h2>{result.heading}</h2>
</div>
```

### 3. Pillar Rating Badge
- **Condition**: `pillar.rating === "proficient" | "emerging"`
- **Element**: RatingBadge component
- **When "proficient"**:
  - Background: #dcfce7 (green light)
  - Text: #15803d (green dark)
  - Icon: Award
- **When "emerging"**:
  - Background: #fff7ed (orange light)
  - Text: #c2410c (orange dark)
  - Icon: TrendingUp

**Code Example**:
```typescript
<span
  className={
    rating === "proficient"
      ? "bg-[#dcfce7] text-[#15803d]"
      : "bg-[#fff7ed] text-[#c2410c]"
  }
>
  {rating === "proficient" ? <Award /> : <TrendingUp />}
  {rating.charAt(0).toUpperCase() + rating.slice(1)}
</span>
```

### 4. Pillar Icon Background (Active Tab)
- **Condition**: `isActive && pillar.rating === "proficient" | "emerging"`
- **Element**: Pillar number badge background in tab button
- **When active + proficient**: Background #dcfce7 (green), text #15803d
- **When active + emerging**: Background #fff7ed (orange), text #c2410c
- **When inactive**: Background #f3f4f6 (gray), text #6b7280

**Code Example**:
```typescript
<div
  className={
    isActive
      ? pillar.rating === "proficient"
        ? "bg-[#dcfce7] text-[#15803d]"
        : "bg-[#fff7ed] text-[#c2410c]"
      : "bg-[#f3f4f6] text-[#6b7280]"
  }
>
  {pillar.id}
</div>
```

### 5. Pillar Detail Icon Box
- **Condition**: `activePillar.rating === "proficient" | "emerging"`
- **Element**: Icon container in pillar detail panel header
- **When "proficient"**:
  - Background: gradient from #dcfce7 to #bbf7d0
  - Shadow: rgba(22,163,74,0.12)
  - Text: #15803d
- **When "emerging"**:
  - Background: gradient from #fff7ed to #fed7aa
  - Shadow: rgba(234,88,12,0.12)
  - Text: #c2410c

**Code Example**:
```typescript
<div
  className={
    activePillar.rating === "proficient"
      ? "bg-gradient-to-br from-[#dcfce7] to-[#bbf7d0]"
      : "bg-gradient-to-br from-[#fff7ed] to-[#fed7aa]"
  }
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
  >
    {activePillar.id}
  </span>
</div>
```

### 6. Proficient Count Display
- **Condition**: `pillarData.filter(p => p.rating === "proficient").length`
- **Element**: Pillar summary dots in scorecard
- **Implementation**: Computed count
```typescript
const proficientCount = pillarData.filter(p => p.rating === "proficient").length;

<div>
  <div className="w-2 h-2 rounded-full bg-[#4ade80]" />
  <span>{proficientCount} Proficient</span>
</div>
<div>
  <div className="w-2 h-2 rounded-full bg-[#fbbf24]" />
  <span>{pillarData.length - proficientCount} Emerging</span>
</div>
```

### 7. Retake Confirmation Modal
- **Condition**: `showRetakeConfirm === true`
- **Element**: Retake confirmation modal overlay
- **When true**: Modal visible with backdrop
- **When false**: Modal hidden

**Code Example**:
```typescript
<AnimatePresence>
  {showRetakeConfirm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50"
      onClick={() => setShowRetakeConfirm(false)}
    >
      {/* modal dialog */}
    </motion.div>
  )}
</AnimatePresence>
```

### 8. Exit Confirmation Modal
- **Condition**: `showExitConfirm === true`
- **Element**: Exit confirmation modal overlay
- **When true**: Modal visible with backdrop
- **When false**: Modal hidden

**Code Example**:
```typescript
<AnimatePresence>
  {showExitConfirm && (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50"
      onClick={() => setShowExitConfirm(false)}
    >
      {/* modal dialog */}
    </motion.div>
  )}
</AnimatePresence>
```

---

## Summary of Conditional Patterns

### Common Patterns

1. **Responsive Visibility**:
   - `className="hidden sm:block"` — show on ≥640px
   - `className="hidden lg:flex"` — show on ≥1024px
   - `className="flex lg:hidden"` — show on <1024px

2. **Set-based Conditions**:
   - `visitedSections.has(id)` — track visited items
   - `expandedSections.has(id)` — track expanded accordions
   - `expandedTasks.has(id)` — track expanded tasks

3. **AnimatePresence for Modals/Overlays**:
```typescript
<AnimatePresence>
  {isOpen && <ModalComponent />}
</AnimatePresence>
```

4. **Ternary for Styling**:
```typescript
className={isActive ? "active-class" : "inactive-class"}
```

5. **Guard Clauses**:
```typescript
const handleAction = () => {
  if (!condition) return;  // Early exit
  // Proceed with action
};
```

6. **Derived Boolean States**:
```typescript
const allVisited = visitedSections.size >= 4;
const allComplete = completedSubtasks === totalSubtasks;
const isActive = activeTab === idx;
```

7. **Enum-based Conditionals**:
```typescript
const statusConfig = {
  idle: {...},
  running: {...},
  success: {...},
  error: {...},
};
const config = statusConfig[status];
```
