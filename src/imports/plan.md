# Overview / Before You Begin — Design Plan

---

## A) Three Design Directions

### Direction A: "MFA Institutional Card Stack"

**Visual concept**
A single centered content column on a warm off-white surface (`#f8f9fb`). The welcome message sits inside an elevated white card with a left-edge accent stripe in MFA navy. Below it, four accordion cards are stacked with hairline borders and subtle box-shadows that deepen on expansion. The footer action area lives inside its own card at the bottom, visually separated from the accordion stack.

**Color strategy**
| Role | Token | Contrast note |
|---|---|---|
| Page surface | `#f8f9fb` | — |
| Card surface | `#ffffff` | — |
| Primary text | `#111827` | 15.4:1 on white |
| Secondary text | `#4b5563` | 7.5:1 on white |
| Muted / helper | `#6b7280` | 5.3:1 on white (passes AA) |
| Disabled text | `#9ca3af` on `#f3f4f6` | 3.0:1 — pair with icon + strikethrough pattern so we never rely on contrast alone |
| MFA Navy accent | `#003A70` | 12.1:1 on white |
| Interactive blue | `#2563eb` | 4.6:1 on white (AA for large text; used only on 14px+ bold buttons) |
| Success green | `#16a34a` | checkmark icon + label, never color-only |
| Accordion accent per section | blue / purple / teal / amber — each ≥ 4.5:1 on its tinted bg |

**Typography strategy**
- System: Inter (already loaded).
- H1 welcome: 24px / 700.
- Intro body: 14px / 400, line-height 1.75.
- Accordion heading: 14.5px / 600.
- Accordion body: 13px / 400, line-height 1.65.
- Helper/progress text: 12.5px / 500.
- All sizes stay ≥ 12px; accordion headings and buttons meet 44px tap-target via padding.

**Elevation strategy**
- Page bg → Card: `box-shadow: 0 2px 12px rgba(0,0,0,0.04)` + 1px border `#e5e7eb`.
- Expanded accordion: shadow deepens to `0 4px 16px rgba(0,0,0,0.06)`, border shifts to section accent.
- Buttons: idle `0 1px 2px`, hover `0 4px 14px` with navy tint.
- No flat surfaces; every interactive region has at least one elevation cue.

**Layout — Desktop 1440**
```
┌──────────────────────────────────────────────────┐
│ HEADER  [Exit]                        [MFA logo] │  h: 56px, sticky
├──────────────────────────────────────────────────┤
│              2px gradient accent line             │
├──────────────────────────────────────────────────┤
│                                                  │
│          ┌────────────────────────┐              │
│          │  Welcome card (max-w   │              │
│          │  680px, centered)      │              │
│          └────────────────────────┘              │
│          progress bar (4 segments)               │
│          ┌────────────────────────┐              │
│          │  Accordion 1           │              │
│          ├────────────────────────┤              │
│          │  Accordion 2           │              │
│          ├────────────────────────┤              │
│          │  Accordion 3           │              │
│          ├────────────────────────┤              │
│          │  Accordion 4           │              │
│          └────────────────────────┘              │
│          ┌────────────────────────┐              │
│          │  Footer action card    │              │
│          │  [Tutorial] [Launch →] │              │
│          └────────────────────────┘              │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Layout — Mobile 390**
- Same vertical stack, `max-w` becomes `100% - 32px` (16px padding each side).
- Buttons stack vertically: Launch full-width on top, Tutorial full-width below.
- Accordion headings wrap to 2 lines max; icon + chevron stay pinned.
- Welcome card padding reduces from 28px to 20px.

---

### Direction B: "Editorial Split — Sidebar Progress"

**Visual concept**
On desktop, the screen splits into two columns. The left column (~320px, sticky) contains the welcome heading, intro text, a vertical stepper showing sections 1–4 with checkmarks, and the two action buttons. The right column is the scrollable accordion content. This gives a persistent view of progress and CTAs, reducing scroll burden. On mobile, it collapses to a single column matching Direction A's vertical stack.

**Color strategy**
Same accessible palette as Direction A, but the left sidebar gets a very light tinted surface (`#f0f4ff` — a whisper of blue) to create figure/ground separation. Right column stays white.

**Typography strategy**
Same as Direction A. The left-column stepper labels use 13px / 600.

**Elevation strategy**
- Left sidebar: `border-right: 1px solid #e5e7eb`, subtle inner shadow on the right edge.
- Right column accordion cards: same as Direction A.
- The split itself creates perceived depth via surface color difference (Gestalt: figure/ground).

**Layout — Desktop 1440**
```
┌──────────────────────────────────────────────────┐
│ HEADER  [Exit]                        [MFA logo] │
├──────────────────────────────────────────────────┤
│ LEFT (320px, sticky)  │  RIGHT (flex-1, scroll)  │
│                       │                           │
│  H1: Welcome          │  Accordion 1 (expanded)   │
│  Intro copy           │  Accordion 2              │
│                       │  Accordion 3              │
│  ● Skills Assessed ✓  │  Accordion 4              │
│  ○ Structure           │                           │
│  ○ Criteria            │                           │
│  ○ Keys to Success     │                           │
│                       │                           │
│  Progress: 1/4        │                           │
│  [Tutorial]           │                           │
│  [Launch Simulation →]│                           │
└──────────────────────────────────────────────────┘
```

**Layout — Mobile 390**
- Collapses to single column. Left sidebar content moves to top (welcome + progress dots inline), then accordion stack, then buttons at bottom.
- Stepper becomes 4 horizontal dots above the accordion.

---

### Direction C: "Numbered Step Cards with Inline Progress Ring"

**Visual concept**
Instead of a traditional accordion list, each section is a full-width numbered card (1–4) with a prominent left-edge number badge. Expanding a card reveals content inline. Near the footer, a small circular progress ring (SVG arc, 0–100%) fills as sections are visited, with the fraction "2/4" in the center. This gives a stronger sense of completion momentum.

**Color strategy**
Same base palette. Each card's number badge gets the section's accent color on a tinted circle. The progress ring uses MFA navy fill on a light gray track.

**Typography strategy**
Same as Direction A, with the addition of the number badge: 18px / 700 inside a 40×40 circle.

**Elevation strategy**
- Unvisited cards: 1px border, minimal shadow.
- Visited (collapsed): left-edge 3px accent bar appears, slightly elevated.
- Expanded: full accent border, deeper shadow, background shifts to section tint.
- Progress ring: sits inside its own micro-card with gentle shadow.

**Layout — Desktop 1440**
```
┌──────────────────────────────────────────────────┐
│ HEADER  [Exit]                        [MFA logo] │
├──────────────────────────────────────────────────┤
│                                                  │
│     Welcome card (centered, max-w 720px)         │
│                                                  │
│     ┌─[1]─ Skills Assessed ─────────── ✓ ▾ ─┐   │
│     │  (expanded content)                     │   │
│     └─────────────────────────────────────────┘   │
│     ┌─[2]─ Assessment Structure ──────── ▾ ──┐   │
│     └─────────────────────────────────────────┘   │
│     ┌─[3]─ Evaluation Criteria ───────── ▾ ──┐   │
│     └─────────────────────────────────────────┘   │
│     ┌─[4]─ Keys to Success ──────────── ▾ ──┐   │
│     └─────────────────────────────────────────┘   │
│                                                  │
│     ┌──────────────────────────────────────┐     │
│     │  (◔) 2/4   [Tutorial] [Launch →]     │     │
│     └──────────────────────────────────────┘     │
└──────────────────────────────────────────────────┘
```

**Layout — Mobile 390**
- Single column, full-width cards with reduced padding.
- Progress ring shrinks to 36×36, sits left of the progress text.
- Buttons stack vertically.

---

## B) Component Inventory + Variants

| Component | Variants / States |
|---|---|
| **AppHeader** | Default (light bg, dark text). Sticky. Contains `ExitButton` and `MFALogo`. |
| **ExitButton** | `default` / `hover` (bg tint) / `focus` (2px ring) / `pressed` (scale 0.97) |
| **MFALogo** | Gradient navy square + "MFA" wordmark + "MFA Institute" label |
| **WelcomeCard** | Single variant. Contains H1 + intro paragraph. Optional left-accent stripe (Dir A) or icon (Dir C). |
| **ProgressIndicator** | Segmented bar (Dir A/B) or ring (Dir C). Props: `completed: number`, `total: 4`. States: `incomplete` / `complete` (green text + check icon). |
| **AccordionItem** | Props: `id`, `title`, `icon`, `accentColor`, `isExpanded`, `isVisited`, `children`. States: `collapsed-unvisited` / `collapsed-visited` (shows ✓) / `expanded` (accent border, deeper shadow, rotated chevron) / `focus` (visible ring around header). |
| **AccordionHeader** | 44px min-height tap target. Contains: icon badge, title (truncate 1 line), visited checkmark (conditional), chevron. |
| **AccordionPanel** | Animated height 0→auto. Contains section-specific content components. |
| **SectionContent** | Subcomponents: `BulletList`, `PillarCard` (for Evaluation Criteria), `SubheadedList` (for Keys to Success). |
| **BulletList** | Colored dot + text. Consistent 13px, 1.65 line-height. |
| **PillarCard** | Percentage badge + pillar name + description. Used only in Evaluation Criteria section. |
| **FooterActionCard** | Contains: progress message, Tutorial button, Launch button. Elevated card surface. |
| **PrimaryButton (Launch)** | `disabled` (gray bg, muted text, no shadow, `cursor-not-allowed`, `aria-disabled`) / `enabled-default` (navy gradient, shadow) / `hover` (darker gradient, deeper shadow, y-lift -1px) / `focus` (2px ring) / `pressed` (scale 0.98) / `loading` (spinner icon, "Launching…" text, `cursor-wait`). |
| **SecondaryButton (Tutorial)** | `disabled` (light gray border, muted text) / `enabled-default` (white bg, gray border) / `hover` (bg tint, darker border) / `focus` (2px ring) / `pressed` (scale 0.98). |
| **ExitConfirmModal** | Backdrop blur + centered card. Contains icon, title, description, Cancel + Exit buttons. |

---

## C) Content Formatting Plan

### Skills Assessed
- Intro paragraph (1–2 sentences).
- Bulleted list: colored dot + skill statement. 7 items.
- Closing italic note.

### Assessment Structure
- Intro paragraph.
- Bulleted list: 5 operational points about notebook interaction.

### Evaluation Criteria
- Intro paragraph.
- 3 × `PillarCard` components (percentage badge | pillar name | description), stacked vertically with 8–12px gap.
- Closing paragraph about Proficient/Emerging levels.

### Keys to Success
- Two sub-sections with bold subheadings:
  - "Working through the notebook:" → 3 bullets
  - "Writing your responses:" → 3 bullets
- No intro paragraph needed; subheadings provide structure.

### General rules
- Max line length: ~65–70 characters for body text (readability).
- List items: no trailing periods unless they are full sentences.
- Percentages in Evaluation Criteria: use a visually distinct badge/tag, not inline text.

---

## D) Accessibility Plan

### Accordion keyboard model
- **Tab**: moves focus to next focusable element (accordion headers are in tab order).
- **Enter / Space**: toggles the focused accordion section open/closed.
- **Arrow Down / Arrow Up** (optional enhancement): moves focus between accordion headers without toggling.
- Multi-open model chosen (see justification below).

### Accordion model justification: Multi-open
- **Why multi-open**: Users may want to cross-reference content between sections (e.g., comparing Skills Assessed with Evaluation Criteria). Forcing single-open creates unnecessary re-opening friction. Miller's Law supports letting users hold context from one section while reading another. Since we only have 4 sections (well within working memory), there's no cognitive overload risk from multiple panels being open.
- **Trade-off acknowledged**: More scroll on mobile. Mitigated by the progress indicator making it clear which sections remain unread.

### ARIA semantics
```
<div role="region" aria-label="Assessment overview sections">
  <!-- Each accordion item: -->
  <h3>
    <button
      aria-expanded="true|false"
      aria-controls="section-panel-{id}"
      id="section-header-{id}"
    >
      {title}
    </button>
  </h3>
  <div
    id="section-panel-{id}"
    role="region"
    aria-labelledby="section-header-{id}"
    hidden  <!-- when collapsed; or use display:none / height:0 with aria management -->
  >
    {content}
  </div>
</div>
```

### Focus order (top to bottom)
1. Exit button (header)
2. Skip-to-content link (visually hidden, revealed on focus)
3. Accordion header 1
4. Accordion header 2
5. Accordion header 3
6. Accordion header 4
7. Tutorial button (footer)
8. Launch Simulation button (footer)

When a panel is expanded, its content (links, etc.) enters the tab order between its header and the next header.

### Additional accessibility requirements
- **Focus ring**: 2px solid `#2563eb` with 2px offset. Visible on all interactive elements.
- **Disabled buttons**: Use `aria-disabled="true"` (not `disabled` attribute alone) so screen readers can still reach and announce them. Include `aria-label` with explanation: "Launch simulation — review all sections to enable".
- **Reduced motion**: Wrap all animations in `prefers-reduced-motion` media query. Accordion expand/collapse becomes instant. Button hover lifts disabled.
- **Color independence**: Visited checkmark uses icon (✓) + potential "Reviewed" sr-only text, never color alone. Disabled state uses muted text + `cursor-not-allowed` + distinct background, not just opacity reduction.
- **Contrast**: All text meets WCAG AA (4.5:1 for normal text, 3:1 for large text/UI components). Disabled text is 3:1 minimum and supplemented by non-color cues.

---

## E) Prototype Plan

### Interactive elements in the React prototype
| Element | Interaction | State managed |
|---|---|---|
| Exit button | Click → opens exit confirm modal | `showExitConfirm: boolean` |
| Exit modal Cancel | Click → closes modal | resets `showExitConfirm` |
| Exit modal Exit | Click → calls `onExit()` | — |
| Accordion headers (×4) | Click / Enter / Space → toggle expanded, mark visited | `expandedSections: Set<number>`, `visitedSections: Set<number>` |
| Tutorial button | Click → (currently no-op / placeholder) | Enabled only when `visitedSections.size === 4` |
| Launch button | Click → sets `launching: true`, delays 1.2s, calls `onLaunchNotebook()` | `launching: boolean` |
| Chevron icon on accordion | Rotates 180° on expand | Derived from `expandedSections` |
| Progress indicator | Reactively updates as `visitedSections` changes | Derived state |
| Visited checkmarks | Appear on collapsed-but-visited accordion items | Derived from `visitedSections` |

### State representation
```typescript
const [expandedSections, setExpandedSections] = useState<Set<number>>(new Set());
const [visitedSections, setVisitedSections] = useState<Set<number>>(new Set());
const [showExitConfirm, setShowExitConfirm] = useState(false);
const [launching, setLaunching] = useState(false);

const allVisited = visitedSections.size >= 4;
```

### Animation approach
- Accordion panels: `height: 0 → auto` via Motion's `AnimatePresence` + `motion.div` with `initial/animate/exit`.
- Chevron rotation: `motion.div` with `animate={{ rotate: isExpanded ? 180 : 0 }}`.
- Button hover lift: `whileHover={{ y: -1 }}`, `whileTap={{ scale: 0.98 }}`.
- Launch spinner: `motion.div` with `animate={{ rotate: 360 }}` infinite loop.
- All wrapped in `@media (prefers-reduced-motion: reduce)` override → set `transition: none`.

---

## F) QA Checklist

- [ ] All 4 accordion sections open and close correctly.
- [ ] Visiting a section (opening it once) persists the checkmark even after closing.
- [ ] Progress counter updates from 0/4 to 4/4 correctly.
- [ ] Both buttons are disabled and show `aria-disabled="true"` when < 4/4 visited.
- [ ] Both buttons become enabled at exactly 4/4, with visual state change (color, shadow, cursor).
- [ ] Launch button shows loading state and calls `onLaunchNotebook` after delay.
- [ ] Exit button opens confirmation modal; Cancel closes it; Exit calls `onExit`.
- [ ] Tab key traverses: Exit → Accordion 1 → … → Accordion 4 → Tutorial → Launch.
- [ ] Enter/Space on accordion header toggles expansion.
- [ ] Focus ring is visible on every interactive element.
- [ ] `aria-expanded` toggles correctly on each accordion button.
- [ ] Screen reader announces accordion state ("Skills Assessed, expanded" / "collapsed").
- [ ] Disabled buttons are announced as disabled by screen reader.
- [ ] No color-only indicators: checkmarks use icon, disabled uses bg + cursor + aria.
- [ ] At 390px width: buttons stack vertically, content doesn't overflow, tap targets ≥ 44px.
- [ ] At 1440px width: content is centered with comfortable max-width, no horizontal stretch.
- [ ] Reduced motion preference disables all transitions/animations.
- [ ] Accordion content text is readable at all widths (no clipping, no hidden overflow).
- [ ] Evaluation Criteria pillar cards display percentage badges distinctly.
- [ ] Long text in accordion panels does not break layout.
