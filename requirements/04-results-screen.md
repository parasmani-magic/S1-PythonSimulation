# Results Screen

## Screen Name
`ResultsScreen`

## Route
`/results` (rendered when `currentScreen === "results"`)

## Purpose
The Results Screen displays post-submission performance feedback organized by evaluation pillars. Users can review their overall performance level (Emerging or Proficient), navigate through detailed feedback for each of the 3 pillars, and choose to either retake the assessment or exit. This screen provides constructive feedback to guide future learning.

## Components Used
- ResultsScreen → src/app/components/results-screen.tsx
- RatingBadge → src/app/components/results-screen.tsx (internal sub-component)
- motion components → motion/react
- AnimatePresence → motion/react
- HelpCircle → lucide-react
- LogOut → lucide-react
- Info → lucide-react
- TrendingUp → lucide-react
- Award → lucide-react
- CheckCircle2 → lucide-react
- ChevronRight → lucide-react
- RotateCcw → lucide-react
- X → lucide-react
- ThumbsUp → lucide-react
- Target → lucide-react
- Sparkles → lucide-react
- ArrowUpRight → lucide-react
- Shield → lucide-react

## Layout & Spatial Architecture

### Root Container
- **Display Model**: `flex flex-col`
- **Sizing**: `h-screen overflow-hidden` — full viewport height
- **Background**: `linear-gradient(180deg, #f0f2f5 0%, #e8ebf0 100%)`

### Header (`<header>`)
- **Display Model**: `flex items-center justify-between`
- **Sizing**: Fixed height `h-[52px]`, `shrink-0`
- **Spacing**: `px-4`
- **Background**: `linear-gradient(180deg, #0f1729 0%, #131d33 100%)`
- **Z-index**: `relative z-50`
- **Children**: Logo + title group (left) + Tutorial/Exit buttons (right, `flex items-center gap-0.5`)

### Accent Line (below header)
- **Sizing**: `h-[2px] relative z-50`
- **Background**: `linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)`

### Main (`<main>`)
- **Display Model**: `flex-1 overflow-y-auto`
- **Inner wrapper**: `max-w-6xl mx-auto py-8 px-6`

### Page Header Block (inside main)
- **Display Model**: Block stacking
- **Children**: h1 title (`mb-1`) → subtitle (`mb-5`) → Info callout (`mb-7`)

### Info Callout
- **Display Model**: `flex items-start gap-3`
- **Sizing**: Full width, `rounded-xl`
- **Spacing**: `px-4 py-3`
- **Background**: `bg-[#eff6ff]`, `border border-[#bfdbfe]`

### Two-Column Content Layout
- **Display Model**: `flex flex-col lg:flex-row gap-6`
- **Left column**: `lg:w-[320px] xl:w-[340px] shrink-0 flex flex-col gap-5`
- **Right column**: `flex-1 min-w-0`

### Left Column Children (stacked with `gap-5`)
1. Overall scorecard card (`rounded-2xl overflow-hidden border`)
2. Pillar tabs section (`flex flex-col gap-1.5` inside `role="tablist"`)
3. Action buttons (`flex flex-col gap-2.5 pt-2`)

### Scorecard Card
- **Display Model**: Vertically split — top gradient panel (`px-5 py-6`) + bottom white panel (`px-5 py-4`)
- **Border**: `rounded-2xl overflow-hidden border border-[#e5e7eb]`

### Pillar Tab List
- **Display Model**: `flex flex-col gap-1.5`
- **Each tab**: `flex items-center gap-3 px-4 py-3 rounded-xl`, full width

### Right Column (Pillar Detail Card)
- **Display Model**: `bg-white rounded-2xl border border-[#e5e7eb] overflow-hidden`
- **Card header**: `px-6 py-5 border-b border-[#f0f1f3]`
- **Feedback sections**: `p-6 space-y-5`
- **Each feedback section**: `rounded-xl border overflow-hidden` with gradient header + white body

## Responsive Constraints & Breakpoints

### Breakpoints Used
- `lg:` (≥1024px) — two-column layout (`flex-col` → `flex-row`); left column gets fixed width
- `xl:` (≥1280px) — left column widens from 320px to 340px

### Structural Shifts
- **Below 1024px**: Single column; scorecard stacks above pillar tabs; reduced spacing
- **≥1024px**: Two-column flex-row; left 320px fixed; right fills remaining space
- **≥1280px**: Left column 340px

### Sizing Scale Adaptations
- Left column: `lg:w-[320px] xl:w-[340px]`
- No font-size breakpoint changes documented in the component
- Main wrapper always `px-6 py-8` (no responsive padding change)

## Media Assets
None

## Key Features
1. Dark header with MFA branding (matching assessment environment)
2. Gradient accent line (same as assessment)
3. Info callout about instructor evaluation
4. Two-column scorecard layout (desktop), single column (mobile)
5. Overall performance card with gradient background (green/Proficient or orange/Emerging)
6. Performance level icon animation (scale spring on mount)
7. Pillar summary dots showing Proficient vs Emerging count
8. 3 vertical pillar tabs in left column
9. Active pillar detail card in right column
10. Feedback organized into "What went well" (green) and "Focus next" (orange) sections
11. Keyboard navigation for pillar tabs (arrow keys)
12. Retake Assessment button with confirmation modal
13. Exit button with confirmation modal (in header and left column)
14. Responsive layout adaptations
15. Animated tab transitions when switching pillars

## Component Visual States & Variants

### Pillar Tab Buttons (`motion.button`)
- **Default/Inactive**: `bg-white/50 border-transparent text-[#6b7280]`, weight 500; no chevron; pillar number badge gray (`bg-[#f3f4f6] text-[#6b7280]`)
- **Hover (inactive)**: `hover:bg-white hover:border-[#e5e7eb] hover:shadow-sm`; `whileHover={{ x: 2 }}`
- **Active**: `bg-white border-[#e0e4ea] shadow-md text-[#111827]`, weight 600; ChevronRight icon visible; pillar badge colored (proficient=green, emerging=orange)
- **Focus**: `tabIndex={0}` when active, `tabIndex={-1}` when inactive; supports keyboard arrow navigation

### RatingBadge (sm / md sizes)
- **Proficient (sm)**: `bg-[#dcfce7] text-[#15803d] px-2.5 py-0.5`, 11px font; Award icon 12px
- **Proficient (md)**: `bg-[#dcfce7] text-[#15803d] px-3.5 py-1`, 12.5px font; Award icon 14px
- **Emerging (sm)**: `bg-[#fff7ed] text-[#c2410c] px-2.5 py-0.5`, 11px font; TrendingUp icon 12px
- **Emerging (md)**: `bg-[#fff7ed] text-[#c2410c] px-3.5 py-1`, 12.5px font; TrendingUp icon 14px

### Retake Assessment Button (`motion.button`)
- **Default**: `bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white rounded-xl`, `shadow: 0 4px 14px rgba(0,58,112,0.25)`
- **Hover**: `whileHover={{ y: -1 }}`
- **Tap**: `whileTap={{ scale: 0.98 }}`

### Exit Button (left column, plain `<button>`)
- **Default**: `border border-[#e5e7eb] bg-white text-[#4b5563]`, `shadow: 0 1px 2px rgba(0,0,0,0.04)`
- **Hover**: `hover:bg-[#f9fafb] hover:border-[#d1d5db]`

### Header Tutorial Button
- **Default**: `text-[#94a3b8]`
- **Hover**: `hover:bg-[#1e293b] hover:text-[#e2e8f0]`

### Header Exit Button
- **Default**: `text-[#f87171]`
- **Hover**: `hover:bg-[#dc2626]/10`

### Retake Modal Buttons
- **Cancel**: `border border-[#334155] text-[#94a3b8]`; hover: `hover:bg-[#334155]/50`
- **Start Retake**: `bg-[#003A70] text-white`; hover: `hover:bg-[#002a52]`

### Exit Modal Buttons
- **Cancel**: `border border-[#334155] text-[#94a3b8]`; hover: `hover:bg-[#334155]/50`
- **Exit**: `bg-[#dc2626] text-white`; hover: `hover:bg-[#b91c1c]`

## Interactions & Handlers

### Pillar Tab Click
- **Element**: Pillar tab button in left column (3 total)
- **Handler**: `onClick={() => setActiveTab(idx)}`
- **Effect**:
  1. Sets `activeTab` state to clicked pillar index (0-2)
  2. Active tab gets highlighted styling (white bg, border, shadow)
  3. Right column content animates out (slide left) and new content animates in (slide right)
  4. Focus moves to clicked tab

### Pillar Tab Keyboard Navigation
- **Element**: Pillar tab buttons
- **Handler**: `handleTabKeyDown(e: React.KeyboardEvent, idx: number)`
- **Effect**:
  - Arrow Down or Arrow Right: Moves to next pillar (wraps to 0 at end)
  - Arrow Up or Arrow Left: Moves to previous pillar (wraps to 2 at start)
  - Updates `activeTab` state
  - Programmatically focuses new tab using `tabRefs.current[next]?.focus()`

### Retake Assessment Button
- **Element**: "Retake Assessment" button with RotateCcw icon (left column)
- **Handler**: `onClick={() => setShowRetakeConfirm(true)}`
- **Effect**: Opens retake confirmation modal

### Retake Modal - Cancel
- **Element**: "Cancel" button in modal
- **Handler**: `onClick={() => setShowRetakeConfirm(false)}`
- **Effect**: Closes modal, no other action

### Retake Modal - Confirm
- **Element**: "Start Retake" button in modal
- **Handler**: Combined handler
- **Effect**:
  1. Closes modal (`setShowRetakeConfirm(false)`)
  2. Calls `onRetake()` prop which:
     - Navigates to scenario (`setCurrentScreen("scenario")`)
     - Resets tasks (`setTasks(deepCloneTasks(initialTasks))`)
     - Closes panels (`setOverviewOpen(false)`)
     - Resets navigation (`setActiveTaskId(1), setActiveSubtaskId("1a"), setExpandedTasks(new Set([1]))`)

### Exit Button (Header)
- **Element**: "Exit" button with LogOut icon in header
- **Handler**: `onClick={() => setShowExitConfirm(true)}`
- **Effect**: Opens exit confirmation modal

### Exit Button (Left Column)
- **Element**: "Exit" button below Retake button
- **Handler**: `onClick={() => setShowExitConfirm(true)}`
- **Effect**: Same as header exit button

### Exit Modal - Cancel
- **Element**: "Cancel" button in modal
- **Handler**: `onClick={() => setShowExitConfirm(false)}`
- **Effect**: Closes modal

### Exit Modal - Confirm
- **Element**: "Exit" button in modal
- **Handler**: Combined handler
- **Effect**:
  1. Closes modal (`setShowExitConfirm(false)`)
  2. Calls `onExit()` prop (currently placeholder)

### Tutorial Button (Header)
- **Element**: "Tutorial" button in header
- **Handler**: None currently active
- **Effect**: Placeholder, does nothing

## State Variables

### ResultsScreen (Local State)
- `activeTab: number` — initial: `0` — Index of currently active pillar tab (0=Pillar 1, 1=Pillar 2, 2=Pillar 3)
- `showRetakeConfirm: boolean` — initial: `false` — Controls visibility of retake confirmation modal
- `showExitConfirm: boolean` — initial: `false` — Controls visibility of exit confirmation modal
- `tabRefs: React.RefObject<(HTMLButtonElement | null)[]>` — initial: `[]` — Array of refs for programmatic focus management

### Hardcoded Data (constants in ResultsScreen.tsx)
- `pillarData: PillarFeedback[]` — Array of 3 pillar objects with feedback
- `overallLevel: ResultLevel` — Hardcoded to `"emerging"` (overall performance)
- `resultMessages: Record<ResultLevel, {heading, body}>` — Map of performance level to message text

### Derived Values
- `result: {heading, body}` — computed from `resultMessages[overallLevel]`
- `activePillar: PillarFeedback` — computed from `pillarData[activeTab]`
- `proficientCount: number` — computed count of pillars with `rating === "proficient"`

## Business Logic

### Pillar Data Structure
```typescript
type ResultLevel = "emerging" | "proficient";

interface PillarFeedback {
  id: number;                  // 1-3
  title: string;               // Pillar name
  rating: ResultLevel;         // Performance level
  wentWell: string[];          // Array of positive feedback items
  focusNext: string[];         // Array of improvement suggestions
}

// Hardcoded pillar data (3 pillars)
const pillarData: PillarFeedback[] = [
  {
    id: 1,
    title: "Data Preparation and Integrity",
    rating: "proficient",
    wentWell: [/* 3 items */],
    focusNext: [/* 2 items */]
  },
  {
    id: 2,
    title: "Statistical Analysis and Interpretation",
    rating: "emerging",
    wentWell: [/* 2 items */],
    focusNext: [/* 3 items */]
  },
  {
    id: 3,
    title: "Model Building and Evaluation",
    rating: "emerging",
    wentWell: [/* 2 items */],
    focusNext: [/* 3 items */]
  }
];

const overallLevel: ResultLevel = "emerging";  // Since 2/3 are emerging
```

### Keyboard Navigation Logic
```typescript
const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
  let next = idx;
  if (e.key === "ArrowDown" || e.key === "ArrowRight") {
    e.preventDefault();
    next = (idx + 1) % pillarData.length;  // Wrap to 0 after 2
  } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
    e.preventDefault();
    next = (idx - 1 + pillarData.length) % pillarData.length;  // Wrap to 2 before 0
  }
  if (next !== idx) {
    setActiveTab(next);
    tabRefs.current[next]?.focus();  // Move keyboard focus
  }
};
```

### Proficient Count Calculation
```typescript
const proficientCount = pillarData.filter(p => p.rating === "proficient").length;
// Used to display "X Proficient, Y Emerging" summary
```

## Validations
None. This is a read-only results display screen with no user input to validate.

## Conditional Features (Show/Hide Logic)

### Overall Performance - Proficient
- **Condition**: `overallLevel === "proficient"`
- **When true**:
  - Scorecard background: Green gradient (`linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)`)
  - Icon: Award (gold medal)
  - Heading: "Proficient"
  - Message: Congratulatory tone
  - Dot colors: More green dots in summary

### Overall Performance - Emerging
- **Condition**: `overallLevel === "emerging"`
- **When true**:
  - Scorecard background: Orange gradient (`linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)`)
  - Icon: TrendingUp (growth arrow)
  - Heading: "Emerging"
  - Message: Encouraging, growth-focused tone

### Pillar Badge - Proficient
- **Condition**: `pillar.rating === "proficient"`
- **When true**:
  - Badge background: #dcfce7 (light green)
  - Badge text: #15803d (dark green)
  - Icon: Award
  - Text: "Proficient"

### Pillar Badge - Emerging
- **Condition**: `pillar.rating === "emerging"`
- **When true**:
  - Badge background: #fff7ed (light orange)
  - Badge text: #c2410c (dark orange)
  - Icon: TrendingUp
  - Text: "Emerging"

### Active Pillar Tab
- **Condition**: `activeTab === idx`
- **When true**:
  - Background: white
  - Border: #e0e4ea
  - Shadow: `0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)`
  - Text color: #111827 (dark)
  - Font weight: 600
  - ChevronRight icon visible
  - Pillar number badge colored (based on rating)
  - Tab index: 0 (keyboard focusable)
  - aria-selected: true

### Inactive Pillar Tab
- **Condition**: `activeTab !== idx`
- **When true**:
  - Background: white/50 (semi-transparent)
  - Border: transparent
  - Shadow: none (sm on hover)
  - Text color: #6b7280 (gray)
  - Font weight: 500
  - No chevron
  - Pillar number badge gray
  - Tab index: -1 (not in tab order)
  - aria-selected: false
  - Hover effect: Slide right 2px (whileHover)

### Retake Confirmation Modal
- **Condition**: `showRetakeConfirm === true`
- **When true**: Full-screen modal overlay visible
- **When false**: Hidden

### Exit Confirmation Modal
- **Condition**: `showExitConfirm === true`
- **When true**: Full-screen modal overlay visible
- **When false**: Hidden

### Scorecard Icon Animation
- **Condition**: Component mount (initial render)
- **Animation**:
  ```typescript
  initial={{ scale: 0 }}
  animate={{ scale: 1 }}
  transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
  ```

### Pillar Content Transition
- **Condition**: `activeTab` changes
- **Exit animation**:
  ```typescript
  exit={{ opacity: 0, x: -8 }}
  ```
- **Enter animation**:
  ```typescript
  initial={{ opacity: 0, x: 12 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 0.2 }}
  ```

### Responsive Layout - Desktop
- **Condition**: `viewport width >= 1024px` (lg breakpoint)
- **When true**:
  - Two-column flex layout
  - Left column: 320-340px fixed width
  - Right column: flex-1
  - Vertical pillar tabs

### Responsive Layout - Mobile
- **Condition**: `viewport width < 1024px`
- **When true**:
  - Single column flex-col
  - Scorecard stacks above pillar tabs
  - Reduced padding

## API / Data Needs

**Props received from parent**:
- `onExit: () => void` - Callback to exit assessment (placeholder)
- `onRetake: () => void` - Callback to reset and return to scenario overview

**Hardcoded data** (pillarData array in ResultsScreen.tsx):
```typescript
const pillarData: PillarFeedback[] = [
  {
    id: 1,
    title: "Data Preparation and Integrity",
    rating: "proficient",
    wentWell: [
      "You attempted to review the data and document your observations.",
      "Your response indicates initial awareness of potential input issues.",
      "Correct identification of missing value patterns across key columns."
    ],
    focusNext: [
      "Improve clarity and structure in your documentation by explicitly stating: what you observed, what you changed, and why the issue affects return calculations or visualization accuracy.",
      "Avoid general statements that do not explain analytical impact."
    ]
  },
  {
    id: 2,
    title: "Statistical Analysis and Interpretation",
    rating: "emerging",
    wentWell: [
      "You correctly applied the t-test methodology to compare group means.",
      "The correlation analysis approach was well-structured and systematic."
    ],
    focusNext: [
      "Strengthen your interpretation of statistical results by connecting p-values and test statistics to practical financial significance.",
      "When presenting findings, clearly distinguish between statistical significance and practical relevance in the MFA context.",
      "Include confidence intervals alongside point estimates to provide a more complete picture."
    ]
  },
  {
    id: 3,
    title: "Model Building and Evaluation",
    rating: "emerging",
    wentWell: [
      "You demonstrated understanding of the train/test split methodology.",
      "Feature importance analysis was correctly implemented and interpreted."
    ],
    focusNext: [
      "Consider cross-validation techniques to provide more robust model evaluation metrics.",
      "Discuss model limitations and potential overfitting risks, especially given the feature set used.",
      "Connect model performance metrics (RMSE, R²) back to practical implications for candidate prediction accuracy."
    ]
  }
];

const overallLevel: ResultLevel = "emerging";

const resultMessages: Record<ResultLevel, { heading: string; body: string }> = {
  emerging: {
    heading: "Emerging",
    body: "This was a solid effort. You demonstrated strengths in parts of the workflow, and there are specific areas to strengthen before retaking the assessment. Review the feedback below to focus on your next attempt."
  },
  proficient: {
    heading: "Proficient",
    body: "Excellent work! You demonstrated strong competency across the assessment. Your analytical approach and documentation met the expected standards. Review the detailed feedback below for areas of continued growth."
  }
};
```

## Design Tokens Used

### Colors
```css
/* Header (same as assessment) */
--header-bg: linear-gradient(180deg, #0f1729 0%, #131d33 100%)
--accent-line: linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)

/* Overall performance card backgrounds */
--proficient-gradient: linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)
--emerging-gradient: linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)

/* Pillar badges */
--proficient-badge-bg: #dcfce7
--proficient-badge-text: #15803d
--emerging-badge-bg: #fff7ed
--emerging-badge-text: #c2410c

/* Feedback sections */
--went-well-bg: linear-gradient(to right, #f0fdf4, #dcfce7)
--went-well-border: #bbf7d0
--went-well-icon: #16a34a
--went-well-text: #15803d

--focus-next-bg: linear-gradient(to right, #fff7ed, #ffedd5)
--focus-next-border: #fed7aa
--focus-next-icon: #ea580c
--focus-next-text: #c2410c

/* Tab colors */
--tab-active-bg: white
--tab-active-border: #e0e4ea
--tab-inactive-bg: rgba(255,255,255,0.5)

/* Modal (dark) */
--modal-bg: #1e293b
--modal-border: #334155
--modal-text: #f1f5f9
--modal-text-muted: #94a3b8
--modal-text-secondary: #64748b
```

### Typography
```css
font-family: 'Inter', sans-serif

/* Page title */
font-size: 24px
font-weight: 700

/* Page subtitle */
font-size: 13.5px
line-height: 1.6

/* Scorecard heading */
font-size: 26px
font-weight: 700

/* "Overall Performance" label */
font-size: 10px
font-weight: 700
text-transform: uppercase
letter-spacing: wider

/* Pillar title (detail card) */
font-size: 18px
font-weight: 600

/* Pillar tab title */
font-size: 12.5px
font-weight: 500 (inactive) / 600 (active)

/* Feedback items */
font-size: 13px
line-height: 1.65

/* Feedback section label */
font-size: 13px
font-weight: 600

/* Badge text */
font-size: 11px (sm) / 12.5px (md)
font-weight: 600

/* Pillar breakdown label */
font-size: 9.5px
text-transform: uppercase
letter-spacing: widest

/* Info callout text */
font-size: 12.5px
line-height: 1.6
```

### Shadows
```css
/* Scorecard */
box-shadow: 0 4px 16px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.03)

/* Active pillar tab */
box-shadow: 0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)

/* Pillar detail card */
box-shadow: 0 2px 12px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.01)

/* Pillar detail icon box (proficient) */
box-shadow: 0 2px 6px rgba(22,163,74,0.12)

/* Pillar detail icon box (emerging) */
box-shadow: 0 2px 6px rgba(234,88,12,0.12)

/* "What went well" section */
box-shadow: 0 1px 4px rgba(22,163,74,0.06)

/* "Focus next" section */
box-shadow: 0 1px 4px rgba(234,88,12,0.06)

/* Modals */
box-shadow: 0 8px 32px rgba(0,0,0,0.24)  /* shadow-2xl */

/* Retake button */
box-shadow: 0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.08)

/* Info callout */
box-shadow: 0 1px 2px rgba(0,0,0,0.03)
```

### Animations
```typescript
/* Page entry */
initial={{ opacity: 0, y: 16 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.35 }}

/* Scorecard icon */
initial={{ scale: 0 }}
animate={{ scale: 1 }}
transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}

/* Pillar content transition */
// Exit
exit={{ opacity: 0, x: -8 }}
// Enter
initial={{ opacity: 0, x: 12 }}
animate={{ opacity: 1, x: 0 }}
transition={{ duration: 0.2 }}

/* Modal overlay */
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}

/* Modal dialog */
initial={{ opacity: 0, scale: 0.95, y: 10 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 10 }}
transition={{ duration: 0.15 }}

/* Inactive tab hover */
whileHover={{ x: 2 }}

/* Retake button hover/tap */
whileHover={{ y: -1 }}
whileTap={{ scale: 0.98 }}
```
