# Scenario Overview

## Screen Name

`ScenarioOverview` (wraps `OptionB` component)

## Route

`/overview` (rendered when `currentScreen === "scenario"`)

## Purpose

The Scenario Overview screen presents essential pre-assessment information organized into four accordion sections. Users must review all sections before they can proceed to the assessment environment. This screen sets expectations about skills assessed, assessment structure, evaluation criteria, and keys to success.

## Components Used

- ScenarioOverview → src/app/components/scenario-overview.tsx (wrapper)
- OptionB → src/app/components/overview-options/option-b.tsx (main layout)
- AppHeader → src/app/components/overview-options/shared.tsx
- ExitModal → src/app/components/overview-options/shared.tsx
- motion components → motion/react
- AnimatePresence → motion/react
- ChevronDown → lucide-react
- CheckCircle2 → lucide-react
- Rocket → lucide-react
- HelpCircle → lucide-react
- Lock → lucide-react
- ArrowRight → lucide-react
- GraduationCap → lucide-react
- Circle → lucide-react
- Code2 → lucide-react (from sectionData)
- BookOpen → lucide-react (from sectionData)
- BarChart3 → lucide-react (from sectionData)
- Lightbulb → lucide-react (from sectionData)

## Layout & Spatial Architecture

### Root Container
- **Display Model**: `flex flex-col`
- **Sizing**: `h-screen overflow-hidden` — full viewport height, no outer scroll
- **Background**: `tokens.color.surface.page` (#f8f9fb)

### AppHeader (top bar)
- **Display Model**: `flex items-center justify-between`
- **Sizing**: Fixed height 56px (`h-14`), `shrink-0`
- **Spacing**: `px-4 sm:px-6`; `border-b border-[#e5e7eb]`

### Flex Body (below header)
- **Display Model**: `flex-1 flex overflow-hidden`
- **Children**: Left aside (desktop sidebar) + Right main (scrollable content)

### Left Sidebar (`<aside>`, desktop only)
- **Display Model**: `hidden lg:flex flex-col`
- **Sizing**: Fixed width `w-[360px] shrink-0`
- **Spacing**: `p-7` (28px all sides)
- **Border**: `border-r border-[#e5e7eb]`
- **Background**: `bg-gradient-to-b from-[#f0f4ff] to-[#f8f9fb]`
- **Children layout**: Welcome block (`mb-8`) → Vertical stepper (`flex-1 mb-8`) → Progress text (`mb-4`) → Buttons (`flex flex-col gap-2.5`)

### Vertical Stepper (inside sidebar)
- **Display Model**: `flex flex-col gap-0.5`
- **Each item**: `flex items-center gap-3`, `rounded-lg`, `px-3 py-2.5`, `min-height: 44px`

### Right Main (`<main>`)
- **Display Model**: `flex-1 overflow-y-auto`
- **Inner wrapper**: `max-w-[680px] mx-auto py-8 lg:py-10 px-4 sm:px-6 lg:px-8`

### Accordion Section Cards
- **Display Model**: `flex flex-col gap-3` (container)
- **Each card**: `rounded-xl border overflow-hidden bg-white`
- **Card header**: `flex items-center justify-between gap-3`, `px-4 sm:px-5 py-4`
- **Card content (when expanded)**: `px-4 sm:px-5 pb-5 pt-1`

### Mobile Bottom Card (mobile only)
- **Display Model**: `flex flex-col gap-2.5` (buttons stacked)
- **Visibility**: `lg:hidden`
- **Background**: white; `rounded-2xl border border-[#e5e7eb]`; `px-5 py-5`
- **Position**: Sticky at bottom of main scroll area

## Responsive Constraints & Breakpoints

### Breakpoints Used
- `sm:` (≥640px) — increases horizontal padding; hides AppHeader brand text logic at sm
- `lg:` (≥1024px) — shows left sidebar (`hidden lg:flex`); hides mobile welcome/bottom card (`lg:hidden`); shows desktop intro text (`hidden lg:block`)

### Structural Shifts
- **Below 1024px**: Single column; no sidebar; mobile welcome header appears at top of main; horizontal progress dots visible; sticky bottom card with action buttons
- **≥1024px**: Two-column split — 360px sticky left sidebar + flex-1 scrollable right column; mobile elements hidden

### Sizing Scale Adaptations
- Right main padding: `px-4` → `sm:px-6` → `lg:px-8`
- Right main vertical padding: `py-8` → `lg:py-10`
- Accordion card header padding: `px-4` → `sm:px-5`

## Media Assets

None

## Key Features

1. Two-column editorial split layout (desktop), single column (mobile)
2. Left sidebar (desktop only) with welcome message, vertical stepper, and action buttons
3. Four accordion sections with icon, title, and expandable content
4. Progress tracking (X/4 sections reviewed)
5. Section-specific accent colors (blue, purple, teal, amber)
6. Launch button that unlocks when all 4 sections are visited
7. Tutorial button (unlocks with all sections visited)
8. Exit button in AppHeader
9. Exit confirmation modal
10. Launching animation state (1200ms delay before navigation)
11. Responsive adaptations for mobile and desktop
12. Keyboard navigation support for sections
13. Visual feedback for visited vs unvisited sections
14. Horizontal progress dots (mobile) vs vertical stepper (desktop)

## Component Visual States & Variants

### Launch Simulation Button (`motion.button`)
- **Disabled (allVisited = false)**: `bg-[#e5e7eb] text-[#9ca3af] cursor-not-allowed`, no shadow
- **Default/Enabled (allVisited = true)**: `bg-gradient-to-r from-[#003A70] to-[#005ea6] text-white cursor-pointer`, `shadow: 0 4px 14px rgba(0,58,112,0.2)`
- **Hover (enabled only)**: `hover:from-[#002a52] hover:to-[#004d8a]`; `whileHover={{ y: -1 }}`
- **Active/Pressed (enabled only)**: `whileTap={{ scale: 0.98 }}`
- **Launching state**: `bg-[#003A70] text-white cursor-wait`, hover/tap disabled; Rocket icon spins
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#2563eb] focus-visible:ring-offset-2`

### Tutorial Button
- **Disabled (allVisited = false)**: `border-[#e5e7eb] text-[#d1d5db] cursor-not-allowed`
- **Default/Enabled (allVisited = true)**: `border-[#e5e7eb] text-[#4b5563] cursor-pointer`
- **Hover (enabled only)**: `hover:bg-white`
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#2563eb]`

### Accordion Section Buttons (section headers)
- **Default/Unvisited**: Text `text-[#6b7280]`, weight 500; Circle icon `text-[#d1d5db]`; border transparent
- **Visited (not expanded)**: Text `text-[#374151]`, weight 500; CheckCircle2 icon `text-[#22c55e]`
- **Expanded**: Text `text-[#111827]`, weight 600; `bg-white shadow-sm border border-[#e5e7eb]`; border changes to `section.accentBorder`; Chevron rotated 180°
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#2563eb]`

### Sidebar Stepper Navigation Items
- **Default/Unvisited**: `text-[#6b7280]`, `Circle` icon `text-[#d1d5db]`, weight 500
- **Visited**: `text-[#374151]`, `CheckCircle2` icon `text-[#22c55e]`
- **Expanded**: `bg-white shadow-sm border border-[#e5e7eb]`, `text-[#111827]`, weight 600
- **Hover (not expanded)**: `hover:bg-white/60`

### Exit Button (AppHeader)
- **Default**: `text-[#6b7280]`, transparent bg
- **Hover**: `hover:text-[#111827] hover:bg-[#f9fafb]`

## Interactions & Handlers

### Section Accordion Click

- **Element**: Section header button (4 total)
- **Handler**: `toggleSection(id: number)` from useOverviewState hook
- **Effect**:
  - Toggles section in `expandedSections` Set
  - Adds section to `visitedSections` Set
  - Chevron rotates 180° when expanded
  - Content animates height 0 → auto
  - Border color changes to section accent when expanded

### Launch Simulation Button

- **Element**: "Launch Simulation" button with Rocket icon
- **Handler**: `handleLaunch()` in OptionB component
- **Effect**:
  - Checks `if (!allVisited) return` (guard clause)
  - Sets `launching = true`
  - Changes button text to "Launching…"
  - Shows spinning rocket icon
  - After 1200ms timeout, calls `onLaunch()` prop
  - Parent sets `currentScreen = "assessment"`

### Tutorial Button

- **Element**: "Tutorial" button with HelpCircle icon
- **Handler**: None (currently disabled placeholder)
- **Effect**: No effect (disabled until all sections visited)

### Exit Button (Header)

- **Element**: "Exit" button in AppHeader
- **Handler**: `() => setShowExitConfirm(true)`
- **Effect**: Opens ExitModal confirmation dialog

### Exit Modal - Cancel

- **Element**: "Cancel" button in modal
- **Handler**: `onCancel` → `() => setShowExitConfirm(false)`
- **Effect**: Closes modal, no other action

### Exit Modal - Confirm

- **Element**: "Exit" button in modal
- **Handler**: `onConfirm` → calls `onExit()` prop
- **Effect**: Closes modal, calls parent exit handler (currently placeholder)

### Overlay Click

- **Element**: Semi-transparent backdrop when modal open
- **Handler**: `onClick={onCancel}` in ExitModal
- **Effect**: Closes modal (same as cancel)

## State Variables

### useOverviewState Hook (shared.tsx)

- `expandedSections: Set<number>` — initial: `new Set()` — Tracks which section accordions are currently open
- `visitedSections: Set<number>` — initial: `new Set()` — Tracks which sections user has expanded at least once
- `showExitConfirm: boolean` — initial: `false` — Controls visibility of exit confirmation modal
- `launching: boolean` — initial: `false` — Controls launching animation state

### Derived State

- `allVisited: boolean` — computed: `visitedSections.size >= 4` — True when all 4 sections have been visited
- `visitedCount: number` — computed: `visitedSections.size` — Count of visited sections (0-4)

## Business Logic

### Launch Unlock Logic

```typescript
// Launch button is only enabled when all 4 sections visited
const allVisited = visitedSections.size >= 4;

// Guard clause in handleLaunch
const handleLaunch = () => {
  if (!allVisited) return; // Button disabled, no action
  setLaunching(true);
  setTimeout(() => onLaunch(), 1200); // 1.2 second delay
};
```

### Section Visit Tracking

```typescript
const toggleSection = useCallback((id: number) => {
  // Toggle expansion state
  setExpandedSections((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  // Always add to visited (never remove)
  setVisitedSections((prev) => new Set(prev).add(id));
}, []);
```

### Section Data Structure

```typescript
// 4 sections defined in sectionData array in shared.tsx
// Each section has:
{
  id: 1-4,
  icon: ReactNode,
  title: string,
  accentColor: string,  // e.g. "#2563eb"
  accentBg: string,     // e.g. "#eff6ff"
  accentBorder: string, // e.g. "#bfdbfe"
  content: ReactNode    // Full JSX content with bullets and formatting
}

// Section 1: Skills Assessed (blue accent)
// Section 2: Assessment Structure (purple accent)
// Section 3: Evaluation Criteria (teal accent)
// Section 4: Keys to Success (amber accent)
```

### Responsive Layout Logic

```typescript
// Desktop (≥1024px): two columns
// - Left: sticky sidebar (360px) with stepper and buttons
// - Right: scrollable accordion content

// Mobile (<1024px): single column
// - Top: welcome header with horizontal progress dots
// - Middle: accordion sections
// - Bottom: sticky card with progress and buttons
```

## Validations

None. This screen has no user input to validate. Progress tracking is automatic based on section clicks.

## Conditional Features (Show/Hide Logic)

### Desktop Sidebar

- **Condition**: `viewport width >= 1024px` (lg breakpoint)
- **When true**: Shows sticky left sidebar with vertical stepper, welcome message, progress text, action buttons
- **When false**: Hides sidebar completely

### Mobile Welcome Header & Bottom Card

- **Condition**: `viewport width < 1024px`
- **When true**: Shows mobile welcome header at top and sticky bottom card with buttons
- **When false**: Hides mobile-specific elements

### Section Visited Checkmark (Stepper)

- **Condition**: `visitedSections.has(section.id)`
- **When true**: Shows green CheckCircle2 icon in stepper/nav
- **When false**: Shows gray Circle icon

### Section Expanded State

- **Condition**: `expandedSections.has(section.id)`
- **When true**:
  - Content panel visible (height: auto)
  - Chevron rotated 180°
  - Border changes to accent color
  - Tab has active styling
- **When false**:
  - Content panel hidden (height: 0)
  - Chevron points down
  - Border transparent/gray
  - Tab has inactive styling

### Launch Button Enabled

- **Condition**: `allVisited === true` (visitedSections.size >= 4)
- **When true**:
  - Button background: gradient (from-[#003A70] to-[#005ea6])
  - Button cursor: pointer
  - Button hover/tap animations enabled
  - Shows "You're ready to begin!" message
- **When false**:
  - Button background: gray (#e5e7eb)
  - Button cursor: not-allowed
  - Button disabled (no hover effects)
  - Shows "Review all sections to continue (X/4)" message with Lock icon

### Tutorial Button Enabled

- **Condition**: `allVisited === true`
- **When true**: Button enabled with normal colors
- **When false**: Button disabled with gray colors

### Launching State

- **Condition**: `launching === true`
- **When true**:
  - Button text: "Launching…"
  - Rocket icon spinning (360deg continuous rotation)
  - Button cursor: wait
  - Button background: solid navy
  - Hover effects disabled
- **When false**: Normal button state

### Exit Confirmation Modal

- **Condition**: `showExitConfirm === true`
- **When true**: Modal overlay and dialog visible with animation
- **When false**: Modal hidden

### Progress Message

- **Condition**: `allVisited === true`
- **When true**: Shows green checkmark + "You're ready to begin!" or "All reviewed"
- **When false**: Shows "X of 4 reviewed" or "Review all sections (X/4)"

### "MFA Institute" Text (AppHeader)

- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **When true**: Shows full "MFA Institute" text next to logo
- **When false**: Hides text, shows only logo

## API / Data Needs

**Props received from parent (ScenarioOverview → OptionB)**:

- `onLaunch: () => void` - Callback to navigate to assessment (sets currentScreen = "assessment")
- `onExit: () => void` - Callback to exit (currently placeholder)

**Static data from shared.tsx**:

- `sectionData: SectionData[]` - Array of 4 section objects with content
- `tokens` - Design token object with colors, spacing, shadows, etc.

## Design Tokens Used

### Colors (from shared.tsx tokens object)

```typescript
// Surface colors
--surface-page: #f8f9fb
--surface-card: #ffffff
--surface-card-hover: #fafbfc

// Text colors
--text-primary: #111827
--text-secondary: #4b5563
--text-muted: #6b7280
--text-helper: #9ca3af
--text-disabled: #9ca3af

// Accent colors
--accent-navy: #003A70
--accent-navy-light: #005ea6

--accent-blue: #2563eb
--accent-blue-light: #eff6ff
--accent-blue-border: #bfdbfe

--accent-purple: #7c3aed
--accent-purple-light: #f5f3ff
--accent-purple-border: #ddd6fe

--accent-teal: #0891b2
--accent-teal-light: #ecfeff
--accent-teal-border: #a5f3fc

--accent-amber: #d97706
--accent-amber-light: #fffbeb
--accent-amber-border: #fde68a

// State colors
--success: #16a34a
--success-bg: #f0fdf4
--danger: #dc2626
--danger-bg: #fef2f2

// Borders
--border-light: #e5e7eb
--border-medium: #d1d5db

// Disabled
--disabled-bg: #f3f4f6
--disabled-text: #9ca3af
--disabled-border: #e5e7eb
```

### Typography

```css
/* Font family */
font-family: 'Inter', system-ui, sans-serif

/* Welcome heading */
font-size: 22px
font-weight: 700
color: #111827

/* Section titles */
font-size: 14.5px
font-weight: 500-600

/* Body text */
font-size: 13-13.5px
line-height: 1.7-1.75

/* Button text */
font-size: 13-14px
font-weight: 500-600

/* Labels (uppercase) */
font-size: 10px
font-weight: 700
text-transform: uppercase
letter-spacing: widest
```

### Spacing (from tokens)

```typescript
xs: 4px
sm: 8px
md: 16px
lg: 24px
xl: 32px
xxl: 48px
```

### Border Radius (from tokens)

```typescript
sm: 8px
md: 12px
lg: 16px
xl: 20px
```

### Shadows (from tokens)

```typescript
sm: "0 1px 2px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.02)";
md: "0 2px 12px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.02)";
lg: "0 4px 20px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.02)";
xl: "0 8px 32px rgba(0,0,0,0.12)";
```

### Additional Design Tokens

```css
/* Sidebar background (desktop) */
background: linear-gradient(to bottom, #f0f4ff 0%, #f8f9fb 100%)

/* Launch button background (enabled) */
background: linear-gradient(135deg, #003A70 0%, #2563eb 100%)
box-shadow: 0 4px 14px rgba(0,58,112,0.2)

/* MFA logo badge */
background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)
box-shadow: 0 2px 6px rgba(0,58,112,0.3)

/* Accent line under header */
background: linear-gradient(90deg, #003A70 0%, #2563eb 40%, #0ea5e9 70%, #003A70 100%)
height: 2px

/* AppHeader */
height: 56px (14 * 4px)
border-bottom: 1px solid #e5e7eb
box-shadow: tokens.elevation.sm
```

### Animations

```typescript
/* Entry animations */

// Page title (mobile)
initial={{ opacity: 0, y: 14 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.35 }}

// Accordion cards (staggered)
initial={{ opacity: 0, y: 14 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}

// Accordion content expand/collapse
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.25, ease: "easeInOut" }}

// Chevron rotation
animate={{ rotate: isExpanded ? 180 : 0 }}
transition={{ duration: 0.2 }}

// Progress dot color change
animate={{ backgroundColor: visited ? "#2563eb" : "#e5e7eb" }}
transition={{ duration: 0.3 }}

// Button unlock animation
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}

/* Launch button launching state */
// Rocket icon spinning
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 1, ease: "linear" }}

/* Modal animations */
// Overlay
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}

// Dialog
initial={{ opacity: 0, scale: 0.95, y: 10 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 10 }}
transition={{ duration: 0.15 }}
```

### Component-Specific Styling

```css
/* Desktop sidebar */
width: 360px
padding: 28px (p-7)
overflow-y: auto
border-right: 1px solid #e5e7eb
background: linear-gradient(to bottom, #f0f4ff, #f8f9fb)

/* Accordion section cards */
border-radius: 12px (rounded-xl)
border: 1px solid (changes based on expanded state)
background: white
box-shadow: varies by state

/* Section icon container */
width: 36px (w-9)
height: 36px (h-9)
border-radius: 8px (rounded-lg)
background: section.accentBg (when expanded/visited)
color: section.accentColor

/* Launch button (desktop sidebar) */
width: 100%
padding-y: 12px (py-3)
border-radius: 12px (rounded-xl)
min-height: 44px
font-size: 14px
font-weight: 600

/* Mobile bottom card */
background: white
border-radius: 24px (rounded-2xl)
border: 1px solid #e5e7eb
padding: 20px (px-5 py-5)
box-shadow: tokens.elevation.md
```
