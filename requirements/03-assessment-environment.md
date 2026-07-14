# Assessment Environment

## Screen Name
`Assessment` (composite screen, rendered when `currentScreen === "assessment"`)

## Route
`/assessment` (rendered when `currentScreen === "assessment"`)

## Purpose
The Assessment Environment is the main workspace where users complete Python coding tasks. It provides a notebook-style interface with 5 tasks containing 11 total subtasks. Users edit code, execute it with simulated output, track progress, and ultimately submit their completed work. This screen combines a dark IDE-inspired sidebar for navigation, a light content area for code/output, and auxiliary panels for notes and overview information.

## Components Used
- App (parent container) → src/app/App.tsx
- AppHeader → src/app/components/overview-options/shared.tsx
- SidebarV2 → src/app/components/sidebar-v2.tsx
- TaskPanelV2 → src/app/components/task-panel-v2.tsx
- SubmitBar → src/app/components/submit-bar.tsx
- OverviewDrawer → src/app/components/overview-drawer.tsx
- NotesPanel → src/app/components/notes-panel.tsx
- TutorialOverlay → src/app/components/tutorial-overlay.tsx
- SubtaskBlockV2 → src/app/components/subtask-block-v2.tsx
- AnimatePresence → motion/react
- Various Lucide icons (see individual components)

## Layout & Spatial Architecture

### Root Container
- **Display Model**: `flex flex-col`
- **Sizing**: `h-screen overflow-hidden` — full viewport height, no outer scroll
- **Background**: `bg-[#f0f2f5]`

### AppHeader (top bar)
- **Display Model**: `flex items-center justify-between`
- **Sizing**: Fixed height 56px (`h-14`), `shrink-0`
- **Spacing**: `px-4`; `border-b border-[#e5e7eb]`

### Accent Line (below header)
- **Sizing**: `h-[2px]`
- **Background**: `linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)`
- **Z-index**: relative, z-50

### Body Row (below header)
- **Display Model**: `flex flex-1 overflow-hidden`
- **Children**: SidebarV2 (fixed) + Main content column + Overlapping panels

### SidebarV2 (`<aside>`)
- **Display Model**: `flex flex-col h-full overflow-hidden`
- **Sizing**: Fixed `w-[272px] min-w-[272px]` — does not flex
- **Background**: `linear-gradient(180deg, #0f1729 0%, #162032 100%)`

### Main Content Column
- **Display Model**: `flex-1 flex flex-col overflow-hidden`
- **Children**: `<main>` (flex-1) + `<SubmitBar>` (sticky bottom)

### Main Area (`<main>`)
- **Display Model**: `flex-1 overflow-hidden bg-[#f0f2f5]`
- **Inner (TaskPanelV2)**: scrollable, `max-w-4xl` content, `px-6 py-6`

### Submit Bar
- **Display Model**: Block (sticky bottom)
- **Sizing**: Hug contents vertically
- **Spacing**: `px-6 py-3`
- **Border**: `border-t shadow-[0_-2px_8px_rgba(0,0,0,0.04)]`

### Notes Panel (`<aside>`, overlay)
- **Display Model**: Fixed position, slides in from right
- **Sizing**: `w-[340px]`
- **Z-index**: 60
- **Position**: Right edge of viewport

### Overview Drawer
- **Display Model**: Fixed position, slides in from left (over sidebar)
- **Sizing**: `w-[360px]`
- **Z-index**: 60
- **Position**: Left edge of viewport

### Tutorial Overlay
- **Display Model**: Fixed full-screen overlay (`fixed inset-0`)
- **Z-index**: 100
- **Background**: `bg-black/50 backdrop-blur-sm`

## Responsive Constraints & Breakpoints

### Breakpoints Used
- No explicit Tailwind responsive breakpoints are used in the assessment layout — it is designed exclusively for desktop use (min width implied)
- The `max-w-4xl` on TaskPanelV2 content naturally limits line length on wide screens

### Structural Shifts
- The layout does not reflow for mobile — sidebar and panels remain at fixed widths
- When NotesPanel opens, the main content column does not resize; the panel overlays from the right
- When OverviewDrawer opens, a semi-transparent backdrop covers the content area

### Sizing Scale Adaptations
- No font-size or padding changes at breakpoints in the assessment shell
- Component-level widths are fixed: SidebarV2 272px, NotesPanel 340px, OverviewDrawer 360px

## Media Assets
None

## Key Features

### Core Functionality
1. **5 Tasks with 11 Subtasks Total**: Sequential workflow from Data Loading to Model Building
2. **Code Editor**: Dark-themed Python editor with line numbers, syntax highlighting simulation
3. **Code Execution**: Simulated Python execution with 1200-2000ms random delay
4. **Output Display**: Terminal-style output panel below each code editor
5. **Progress Tracking**: Real-time progress bars and completion counts
6. **Submit Workflow**: Multi-step confirmation modal with success/error states

### Navigation Features
7. **Task Expansion/Collapse**: Accordion-style sidebar navigation
8. **Subtask Selection**: Click to focus specific subtask in main panel
9. **Active State Highlighting**: Visual feedback for selected task/subtask
10. **Breadcrumb Bar**: Sticky breadcrumb showing current task and completion status

### Auxiliary Features
11. **Notes Panel**: Collapsible right panel (340px) for user notes with auto-save simulation
12. **Overview Drawer**: Left overlay (360px) with assessment instructions
13. **Tutorial Overlay**: Multi-slide tutorial walkthrough (5 slides)
14. **Code Reset**: Restore original code if modified
15. **Code Copy**: Copy code to clipboard

### Header Features
16. **Tutorial Button**: Opens tutorial overlay
17. **Notes Button**: Toggles notes panel
18. **Exit Button**: Opens exit confirmation modal

### State Management
19. **Auto-save Simulation**: Notes panel shows save status (unsaved/saving/saved)
20. **Modified Badges**: Visual indicator when code differs from original
21. **Status Badges**: Idle/Running/Success/Error states per subtask

## Component Visual States & Variants

### Run Button (SubtaskBlockV2)
- **Default/Idle**: Blue background `bg-[#2563eb] text-white`, enabled, "Run" text with Play icon
- **Running/Disabled**: `bg-[#2563eb]/60 cursor-not-allowed`, "Running…" text with Loader2 spinner
- **Hover (idle only)**: `hover:bg-[#1d4ed8]`
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#2563eb]`

### Reset Code Button (SubtaskBlockV2)
- **Default**: Icon-only button `text-[#64748b]`
- **Hover**: `hover:text-[#e2e8f0]`
- **Visible only when**: `hasChanges === true` (code !== originalCode)

### Copy Button (SubtaskBlockV2)
- **Default**: Copy icon, `text-[#64748b]`
- **Copied state (2s)**: Check icon, `text-[#4ade80]`

### Status Badge (SubtaskBlockV2)
- **idle**: `bg-[#1e293b] text-[#64748b]` — "Ready"
- **running**: `bg-[#1e40af]/20 text-[#60a5fa]` — "Running" + spinner
- **success**: `bg-[#16a34a]/15 text-[#4ade80]` — "Success"
- **error**: `bg-[#dc2626]/15 text-[#f87171]` — "Error"

### Cell Label Badge (SubtaskBlockV2)
- **idle/running**: default gray
- **success**: `bg-[#dcfce7] text-[#15803d]`
- **error**: `bg-[#fef2f2] text-[#dc2626]`

### Modified Badge (SubtaskBlockV2)
- **Shown when**: `hasChanges === true`
- **Style**: `bg-[#fff7ed] text-[#ea580c] rounded-full px-2 py-0.5` — "Modified"

### Submit Assessment Button (SubmitBar)
- **Disabled (allComplete = false)**: `bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed`
- **Enabled (allComplete = true)**: Gradient background, `text-white cursor-pointer`
- **Hover (enabled)**: Shadow/brightness change
- **No focus ring defined at SubmitBar level**

### Overview ("Start Here") Button (SidebarV2)
- **Default**: Cyan gradient background, white text
- **Active (overviewOpen = true)**: Adds cyan border ring
- **Hover**: `whileHover={{ y: -1 }}`

### Sidebar Task Row Button
- **Default**: transparent bg, `text-[#94a3b8]`
- **Active task**: `text-[#e2e8f0]`, slightly highlighted
- **Hover**: `hover:bg-[#1a2e4a]/40`

### Sidebar Subtask Row Button
- **Default**: transparent bg, `text-[#64748b]`, weight 400
- **Active subtask**: `bg-[#2563eb]/15 text-[#93c5fd]`, weight 500
- **Hover**: `hover:bg-white/5`

## Interactions & Handlers

### Run Code Button (SubtaskBlockV2)
- **Element**: Blue "Run" button with Play icon in subtask toolbar
- **Handler**: `onRun(subtask.id)` → `handleRun(subtaskId)` in App.tsx
- **Effect**:
  1. Sets `subtask.status` to `"running"`
  2. Clears `subtask.output` to empty string
  3. Simulates execution for 1200-2000ms (random delay)
  4. Retrieves output from `simulatedOutputs` map using subtask ID as key
  5. Sets `subtask.status` to `"success"` or `"error"` based on `isError` flag
  6. Sets `subtask.output` to retrieved output string

### Code Change (SubtaskBlockV2)
- **Element**: Textarea in code editor
- **Handler**: `onChange={(e) => onCodeChange(subtask.id, e.target.value)}` → `handleCodeChange(subtaskId, code)` in App.tsx
- **Effect**:
  1. Updates `tasks` state immutably
  2. Finds subtask by ID and updates its `code` property
  3. Triggers "Modified" badge to appear (if `code !== originalCode`)
  4. Triggers "Reset" button to appear

### Reset Code Button
- **Element**: RotateCcw icon button in subtask toolbar (only visible if modified)
- **Handler**: `onClick={() => onCodeChange(subtask.id, originalCode)}`
- **Effect**:
  1. Calls `handleCodeChange` with original code from `originalCodes` map
  2. "Modified" badge disappears
  3. "Reset" button disappears

### Copy Code Button
- **Element**: Copy icon button in subtask toolbar
- **Handler**: `handleCopy()` local to SubtaskBlockV2
- **Effect**:
  1. Copies code to clipboard using `navigator.clipboard.writeText()`
  2. Shows checkmark icon for 2 seconds
  3. Returns to copy icon

### Task Expansion Toggle (SidebarV2)
- **Element**: Task row button in sidebar
- **Handler**: `toggleTask(taskId)` in App.tsx
- **Effect**:
  1. Toggles task ID in `expandedTasks` Set
  2. If was in Set: removes it, collapses subtask list
  3. If not in Set: adds it, expands subtask list
  4. Chevron rotates 90° on expansion

### Subtask Selection (SidebarV2)
- **Element**: Subtask row button in sidebar
- **Handler**: `selectSubtask(taskId, subtaskId)` in App.tsx
- **Effect**:
  1. Sets `activeTaskId` to clicked task
  2. Sets `activeSubtaskId` to clicked subtask
  3. Ensures parent task is in `expandedTasks` Set
  4. Main panel updates to show selected subtask
  5. Sidebar highlights active subtask with blue background

### Overview Button (SidebarV2)
- **Element**: "Start Here" cyan button in sidebar
- **Handler**: `toggleOverview()` in App.tsx → `setOverviewOpen(!overviewOpen)`
- **Effect**:
  - If closed: Opens OverviewDrawer from left
  - If open: Closes OverviewDrawer
  - Button highlights with cyan border when drawer open

### Tutorial Button (AppHeader)
- **Element**: "Tutorial" button with HelpCircle icon in header
- **Handler**: `onTutorialOpen` → `() => setTutorialOpen(true)` in App.tsx
- **Effect**: Opens TutorialOverlay modal with 5 slides

### Notes Button (AppHeader)
- **Element**: "Notes" button with StickyNote icon in header
- **Handler**: `onNotesOpen` → `() => setNotesOpen(!notesOpen)` in App.tsx
- **Effect**:
  - If closed: Slides NotesPanel in from right
  - If open: Slides NotesPanel out to right

### Exit Button (AppHeader)
- **Element**: "Exit" button with LogOut icon in header (red text)
- **Handler**: Opens exit confirmation modal
- **Effect**: Shows modal, if confirmed calls `onExit()` (currently placeholder)

### Submit Assessment Button (SubmitBar)
- **Element**: "Submit Assessment" button in sticky bottom bar
- **Handler**: `handleSubmitClick()` in SubmitBar
- **Effect**:
  - Only enabled if `allComplete === true`
  - Opens submit confirmation modal with checklist
  - Shows warning about inability to edit after submission

### Submit Modal - Confirm
- **Element**: "Submit Assessment" button in modal
- **Handler**: `handleConfirmSubmit()` in SubmitBar
- **Effect**:
  1. Sets modal state to "submitting"
  2. Shows spinner + "Submitting..." for 2000ms
  3. 90% probability: Success → shows checkmark, "Done" button
  4. 10% probability: Error → shows warning icon, "Retry" option
  5. On success + "Done": calls `onSubmitted()` → navigates to Results screen

### Notes Text Change (NotesPanel)
- **Element**: Textarea in notes panel
- **Handler**: `handleChange(value)` → triggers auto-save with debounce
- **Effect**:
  1. Calls `onNotesChange(value)` → updates `notes` state in App.tsx
  2. Sets save status to "unsaved"
  3. After 1000ms debounce, sets status to "saving"
  4. After 400ms simulated save, sets status to "saved"

### Tutorial Navigation
- **Element**: "Next" / "Get Started" buttons in TutorialOverlay
- **Handler**: `setStep(step + 1)` or `onClose()`
- **Effect**: Advances through 5 tutorial slides, closes on final slide

### Output Collapse Toggle (SubtaskBlockV2)
- **Element**: Output header button
- **Handler**: `setOutputCollapsed(!outputCollapsed)`
- **Effect**: Toggles output panel height between 0 and auto

## State Variables

### App.tsx (Main State)
- `currentScreen: "landing" | "scenario" | "assessment" | "results"` — initial: `"landing"` — Controls which top-level screen renders
- `tasks: Task[]` — initial: `deepCloneTasks(initialTasks)` — Array of all task/subtask data with code and outputs
- `activeTaskId: number | null` — initial: `1` — Currently selected task ID (shown in main panel)
- `activeSubtaskId: string | null` — initial: `"1a"` — Currently selected subtask ID
- `expandedTasks: Set<number>` — initial: `new Set([1])` — Set of task IDs with expanded subtask lists in sidebar
- `overviewOpen: boolean` — initial: `false` — Controls OverviewDrawer visibility
- `notesOpen: boolean` — initial: `false` — Controls NotesPanel visibility
- `notes: string` — initial: `""` — Notes textarea content
- `tutorialOpen: boolean` — initial: `false` — Controls TutorialOverlay visibility
- `overviewTriggerRef: React.RefObject<HTMLButtonElement>` — initial: `null` — Ref to overview button for focus management

### App.tsx (Derived/Computed)
- `originalCodes: Record<string, string>` — useMemo — Map of subtask ID to original code string for reset functionality
- `activeTask: Task | undefined` — derived from `tasks.find(t => t.id === activeTaskId)` — Currently selected task object
- `totalSubtasks: number` — computed via `tasks.reduce` — Total count of all subtasks across all tasks
- `completedSubtasks: number` — computed — Count of subtasks with `status === "success"`
- `allComplete: boolean` — computed — `completedSubtasks === totalSubtasks`

### SubtaskBlockV2 (Local State)
- `copied: boolean` — initial: `false` — Temporary state for copy button feedback (2s timeout)
- `outputCollapsed: boolean` — initial: `false` — Whether output panel is collapsed

### SubmitBar (Local State)
- `state: SubmitState` — initial: `allComplete ? "ready" : "disabled"` — Submit button state
- `showModal: boolean` — initial: `false` — Submit modal visibility
- `modalState: "confirm" | "submitting" | "success" | "error"` — initial: `"confirm"` — Submit modal workflow state

### NotesPanel (Local State)
- `saveStatus: SaveStatus` — initial: `notes ? "saved" : "empty"` — Auto-save status indicator
- `lastSaved: string` — initial: `notes` — Last successfully saved notes value

### TutorialOverlay (Local State)
- `step: number` — initial: `0` — Current slide index (0-4)

### HeaderV2 / AppHeader (Local State)
- `showExitConfirm: boolean` — initial: `false` — Exit confirmation modal visibility

## Business Logic

### Code Execution Simulation (handleRun in App.tsx)
```typescript
const handleRun = useCallback((subtaskId: string) => {
  // Step 1: Set status to "running", clear output
  setTasks((prev) =>
    prev.map((t) => ({
      ...t,
      subtasks: t.subtasks.map((s) =>
        s.id === subtaskId ? { ...s, status: "running" as const, output: "" } : s
      ),
    }))
  );

  // Step 2: Simulate execution delay (1200-2000ms random)
  setTimeout(() => {
    // Step 3: Retrieve simulated output from map
    const sim = simulatedOutputs[subtaskId];
    
    // Step 4: Update status and output
    setTasks((prev) =>
      prev.map((t) => ({
        ...t,
        subtasks: t.subtasks.map((s) =>
          s.id === subtaskId
            ? {
                ...s,
                status: sim?.isError ? ("error" as const) : ("success" as const),
                output: sim?.output || "Execution complete. No output.",
              }
            : s
        ),
      }))
    );
  }, 1200 + Math.random() * 800);
}, []);
```

### Progress Calculation
```typescript
// Total subtasks count
const totalSubtasks = tasks.reduce((a, t) => a + t.subtasks.length, 0);

// Completed subtasks count
const completedSubtasks = tasks.reduce(
  (a, t) => a + t.subtasks.filter((s) => s.status === "success").length,
  0
);

// All complete check
const allComplete = completedSubtasks === totalSubtasks;

// Task-level progress (used in sidebar)
const { completed, total } = getTaskProgress(task);
const pct = (completed / total) * 100;
```

### Submit Modal Workflow
```typescript
// Success probability: 90%
// Error probability: 10%

handleConfirmSubmit() {
  setModalState("submitting");
  setTimeout(() => {
    if (Math.random() > 0.1) {
      setModalState("success");  // 90% chance
    } else {
      setModalState("error");    // 10% chance
    }
  }, 2000);
}
```

### Deep Clone for Retakes
```typescript
function deepCloneTasks(tasks: Task[]): Task[] {
  return JSON.parse(JSON.stringify(tasks));
}

// Used when retaking assessment from Results screen
setTasks(deepCloneTasks(initialTasks));
```

## Validations

### Submit Button Enablement
- **Rule**: Button only enabled when `allComplete === true`
- **Check**: Every subtask across all 5 tasks must have `status === "success"`
- **Visual**: Gray background + "not-allowed" cursor when disabled
- **Message**: "X subtasks remaining" shown in submit bar when incomplete

### Code Execution
- **Rule**: Only runs if `status !== "running"` (prevents double-click)
- **Implementation**: Button disabled attribute set to `isRunning` in SubtaskBlockV2

### Notes Auto-Save
- **Rule**: Only triggers debounced save if `value.trim()` is not empty
- **Implementation**: Empty notes set status to "empty", non-empty trigger auto-save after 1000ms

## Conditional Features (Show/Hide Logic)

### Submit Bar - Incomplete State
- **Condition**: `allComplete === false`
- **When true**: 
  - Shows gray circle icon with number badge
  - Shows text "X subtasks remaining"
  - Submit button has gray background (#e5e7eb)
  - Submit button cursor: not-allowed
  - Submit button disabled
- **When false**: (see Complete State below)

### Submit Bar - Complete State
- **Condition**: `allComplete === true`
- **When true**:
  - Shows green CheckCircle2 icon
  - Shows text "All tasks complete — ready to submit"
  - Submit button has gradient background
  - Submit button cursor: pointer
  - Submit button enabled with hover effects
- **When false**: (see Incomplete State above)

### Modified Code Badge (SubtaskBlockV2)
- **Condition**: `hasChanges` where `hasChanges = subtask.code !== originalCode`
- **When true**:
  - Shows orange "MODIFIED" badge in output header
  - Shows Reset button (RotateCcw icon) in toolbar
- **When false**:
  - Hides badge and reset button

### Subtask Status Indicators (SubtaskBlockV2)
- **Condition**: `subtask.status === "idle"`
- **When true**:
  - Run button: blue background, enabled, "Run" text
  - Status badge: dark bg, gray text, "Ready"
  - Output panel shows: "Run cell to see output"

- **Condition**: `subtask.status === "running"`
- **When true**:
  - Run button: dimmed blue background, disabled, "Running..." text with Loader2 spinner
  - Status badge: blue tint bg, "Running" text + spinner
  - Output panel shows: animated bouncing dots + "Executing" text

- **Condition**: `subtask.status === "success"`
- **When true**:
  - Run button: re-enabled
  - Status badge: green tint bg, CheckCircle2 icon, "Success" text
  - Cell label badge: green background
  - Output panel shows: actual output in normal text color

- **Condition**: `subtask.status === "error"`
- **When true**:
  - Run button: re-enabled
  - Status badge: red tint bg, AlertTriangle icon, "Error" text
  - Cell label badge: red background
  - Output panel shows: error output in red text (#f87171)

### Task Expansion (SidebarV2)
- **Condition**: `expandedTasks.has(task.id)`
- **When true**:
  - Chevron rotated 90 degrees
  - Subtask list visible (height: auto)
  - Left border visible on subtask container
- **When false**:
  - Chevron points right (0 degrees)
  - Subtask list hidden (height: 0)

### Active Subtask Highlight (SidebarV2)
- **Condition**: `activeTaskId === task.id && activeSubtaskId === subtask.id`
- **When true**:
  - Background: blue tint (#2563eb/15)
  - Text color: light blue (#93c5fd)
  - Font weight: 500
- **When false**:
  - Background: transparent
  - Text color: gray (#64748b)
  - Font weight: 400

### Notes Panel Visibility
- **Condition**: `notesOpen === true`
- **When true**:
  - NotesPanel slides in from right (x: 340 → 0)
  - Panel visible at 340px width
- **When false**:
  - Panel off-screen (x: 340)

### Overview Drawer Visibility
- **Condition**: `overviewOpen === true`
- **When true**:
  - Drawer slides in from left (x: -360 → 0)
  - Semi-transparent backdrop visible
  - "Start Here" button highlighted with cyan border
- **When false**:
  - Drawer off-screen (x: -360)
  - No backdrop

### Tutorial Overlay Visibility
- **Condition**: `tutorialOpen === true`
- **When true**: Full-screen modal overlay with tutorial slides
- **When false**: Hidden

### Exit Confirmation Modal
- **Condition**: `showExitConfirm === true` in AppHeader
- **When true**: Modal overlay and dialog visible
- **When false**: Hidden

### Submit Confirmation Modal States
- **Condition**: `modalState === "confirm"`
- **When true**: Shows checklist and warning, "Go back" + "Submit" buttons

- **Condition**: `modalState === "submitting"`
- **When true**: Shows spinner, "Submitting..." text, no buttons (cannot close)

- **Condition**: `modalState === "success"`
- **When true**: Shows green checkmark animation, success message, "Done" button

- **Condition**: `modalState === "error"`
- **When true**: Shows red warning icon, error message, "Cancel" + "Retry" buttons

### Output Panel Collapse (SubtaskBlockV2)
- **Condition**: `outputCollapsed === true`
- **When true**: Output content height: 0, ChevronDown icon
- **When false**: Output content height: auto, ChevronUp icon

### Copy Button Feedback
- **Condition**: `copied === true` (for 2 seconds after copy)
- **When true**: Shows green Check icon
- **When false**: Shows gray Copy icon

## API / Data Needs

**Props received from parent screens**:
- None (assessment screen is parent, manages all state)

**Static data**:
- `initialTasks` from data.ts — Array of 5 Task objects with pre-filled code
- `simulatedOutputs` from App.tsx — Map of subtask ID to output strings and error flags (11 entries)

**Data structure**:
```typescript
interface Subtask {
  id: string;              // e.g. "1a", "2b"
  title: string;
  code: string;            // Editable Python code
  output: string;          // Execution result
  status: "idle" | "running" | "success" | "error";
}

interface Task {
  id: number;              // 1-5
  title: string;
  description: string;
  instructions: string;
  subtasks: Subtask[];
  completed: boolean;      // Derived field (unused)
}

// simulatedOutputs map
Record<string, { output: string; isError: boolean }>
```

## Design Tokens Used

### Colors (Assessment Environment)
```css
/* AppHeader (dark theme) */
--header-bg: linear-gradient(180deg, #0f1729 0%, #131d33 100%)
--header-border: rgba(255,255,255,0.06)
--header-shadow: 0 1px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.02)

/* Accent line under header */
--accent-line: linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)

/* Sidebar (dark theme) */
--sidebar-bg: linear-gradient(180deg, #0f1729 0%, #162032 100%)
--sidebar-text-primary: #e2e8f0
--sidebar-text-secondary: #64748b
--sidebar-text-muted: #475569
--sidebar-border: #1e3a5f
--sidebar-hover: rgba(#1a2e4a, 0.4)

/* Main content area */
--content-bg: #f0f2f5
--card-bg: #ffffff

/* Code editor (dark) */
--editor-bg: #0f172a
--editor-line-numbers-text: #334155
--editor-code-text: #e2e8f0
--editor-caret: #60a5fa

/* Status colors */
--idle-bg: #1e293b
--idle-text: #64748b

--running-bg: rgba(30,64,175,0.2)
--running-text: #60a5fa

--success-bg: rgba(22,163,74,0.15)
--success-text: #4ade80
--success-light: #dcfce7
--success-border: #bbf7d0

--error-bg: rgba(220,38,38,0.15)
--error-text: #f87171
--error-light: #fef2f2
--error-border: #fecaca
```

### Typography
```css
/* Font families */
--font-ui: 'Inter', sans-serif
--font-code: 'JetBrains Mono', 'Fira Code', monospace

/* AppHeader */
font-size: 14px (logo text)
font-size: 11.5px (subtitle)
font-size: 12px (buttons)

/* SidebarV2 */
font-size: 9.5px (section labels, uppercase)
font-size: 12.5px (task titles)
font-size: 12px (subtask titles)
font-size: 10.5px (progress footer)

/* TaskPanelV2 */
font-size: 14px (task title in breadcrumb)
font-size: 11px (badges)
font-size: 13.5px (task description)
font-size: 13px (instructions)

/* SubtaskBlockV2 */
font-size: 12px (run button)
font-size: 10.5px (cell label badge)
font-size: 13px (subtask title)
font-size: 10px (status badge)
font-size: 12px (line numbers)
font-size: 12px (code)
font-size: 11px (output header)
font-size: 12px (output content)

/* SubmitBar */
font-size: 13px (status message)
font-size: 14px (submit button)

/* NotesPanel */
font-size: 14px (title)
font-size: 11px (save status)
font-size: 13px (textarea)

/* TutorialOverlay */
font-size: 48px (emoji visual)
font-size: 18px (slide title)
font-size: 14px (slide body)
```

### Spacing
```css
/* AppHeader */
height: 56px (h-14)
padding: 16px (px-4)

/* Accent line */
height: 2px

/* SidebarV2 */
width: 272px
padding: 12px (px-3)

/* Task panel content */
max-width: 1024px (max-w-4xl)
padding: 24px (px-6 py-6)

/* Subtask blocks */
gap: 16px (gap-4)

/* Submit bar */
padding: 12px 24px (px-6 py-3)

/* NotesPanel */
width: 340px
padding: 16px (p-4)

/* OverviewDrawer */
width: 360px
padding: 20px (px-5 py-5)
```

### Shadows
```css
/* AppHeader */
box-shadow: 0 1px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.02)

/* Subtask cards */
box-shadow: 0 2px 8px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.01)

/* Submit bar (top shadow) */
box-shadow: 0 -2px 8px rgba(0,0,0,0.04)

/* NotesPanel (left shadow) */
box-shadow: -8px 0 24px rgba(0,0,0,0.06)

/* OverviewDrawer (right shadow) */
box-shadow: 8px 0 32px rgba(0,0,0,0.12), 2px 0 8px rgba(0,0,0,0.06)

/* Modals */
box-shadow: 0 8px 32px rgba(0,0,0,0.24)
```

### Animations
```typescript
/* Subtask card entry (staggered) */
initial={{ opacity: 0, y: 12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.25, delay: index * 0.07 }}

/* Task expansion */
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.2, ease: "easeInOut" }}

/* Output content */
initial={{ opacity: 0, y: 4 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.2 }}

/* NotesPanel slide */
initial={{ x: 340 }}
animate={{ x: 0 }}
exit={{ x: 340 }}
transition={{ type: "spring", damping: 28, stiffness: 320 }}

/* OverviewDrawer slide */
initial={{ x: -360 }}
animate={{ x: 0 }}
exit={{ x: -360 }}
transition={{ type: "spring", damping: 30, stiffness: 340 }}

/* Submit modal */
initial={{ opacity: 0, scale: 0.95, y: 10 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 10 }}
transition={{ duration: 0.15 }}

/* Progress bar fill */
initial={{ width: 0 }}
animate={{ width: `${pct}%` }}
transition={{ duration: 0.4, ease: "easeOut" }}

/* Chevron rotation */
animate={{ rotate: isExpanded ? 90 : 0 }}
transition={{ duration: 0.15 }}
```
