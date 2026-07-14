Analyze all source files in this Figma Make project and generate comprehensive screen and feature-wise requirements documents as .md files inside a "requirements" folder. Follow the structure and rules below exactly to ensure a pixel-perfect, high-fidelity developer implementation.

---

## FILE STRUCTURE TO GENERATE

Create one .md file per screen/major feature plus supporting files:

requirements/
  README.md                        ← index of all files
  01-<screen-name>.md              ← one per screen (e.g. 01-product-overview.md)
  02-<screen-name>.md
  ...
  NN-design-principles.md          ← global design tokens, typography scale, motion, colors
  NN-conditional-features.md       ← all show/hide and conditional logic
  NN-data-models.md                ← all data shapes, types, constants

---

## RULES FOR EACH SCREEN FILE (01-xx.md, 02-xx.md ...)

Each screen file MUST contain ALL of the following sections in this exact order:

### ## Screen Name
Exact name matching the component name in App.tsx (e.g. "LandingScreen", "ProductOverview"). This is used as an anchor by downstream tooling — do not paraphrase or rename it.

### ## Route
The URL path for this screen (e.g. "/", "/assessment", "/results"). If not explicitly defined in code, infer from the screen's role.

### ## Purpose
1–3 sentences describing what this screen does and who uses it.

### ## Components Used
List every imported component rendered by this screen, with the file path.
Format:
ComponentName → src/app/components/component-name.tsx

### ## Layout & Spatial Architecture
For every major container and layout block on this screen, explicitly define the structural mechanics extracted from Tailwind classes or CSS:
- Display Model: Identify if it uses Flexbox or Grid (e.g., flex-col, grid-cols-12).
- Alignment & Justification: Detail how child components are aligned (e.g., items-center, justify-between).
- Spacing Mechanics: Document the exact gaps between elements, clearly distinguishing between inner padding (p-X) and outer margins (m-X).
- Sizing Constraints: Define whether elements/containers use Hug Contents (w-fit), Fill Container (flex-1, w-full), or Fixed Dimensions (e.g., w-[360px]).

### ## Responsive Constraints & Breakpoints
Document how the screen and its internal components layout shift across viewports:
- Breakpoints Used: Note every breakpoint active on this screen (e.g., sm:, md:, lg:, xl:).
- Structural Shifts: Detail the behavior when scaling (e.g., "At md:, parent switches from flex-col to flex-row; sidebar hides behind a hamburger menu").
- Sizing Scale Adaptations: Note changes to paddings, font sizes, or widths across breakpoints.

### ## Media Assets
CRITICAL: Extract every image URL, video URL, icon import, or static asset reference used in this screen or any of its child components. 
Include URLs from:
- Hardcoded string literals (e.g. productImages array)
- Data files (e.g. data.ts, constants.ts)
- Props passed down to child components
- CSS background-image values

Format:
asset-label: <full URL or import path>
  alt: <alt text if available>
  used-in: <component name where it appears>

If no media assets exist for this screen, write: "None"

### ## Key Features
Numbered list of every distinct feature visible or functional on this screen.

### ## Component Visual States & Variants
For every interactive element on this screen (buttons, inputs, cards, links), document the exact CSS/Tailwind state variants:
- Default/Resting: The base style.
- Hover & Focus: Style changes when hovered or focused (e.g., hover:bg-neutral-800 focus:ring-2).
- Active/Pressed: Visual state on-click.
- Disabled: Opacity, background color, and pointer events when the element is locked.
- Error/Success States: Validation UI styling (e.g., border-red-500 text-red-600).

### ## Interactions & Handlers
For every user interaction (click, hover, input, keyboard shortcut):
- Element: what the user interacts with
- Handler: the function name
- Effect: what changes in state or UI

### ## State Variables
List every useState, useRef, useReducer, useMemo declared in this screen or its direct children. Format:
variableName: type — initial value — purpose

### ## Business Logic
Describe every non-trivial computation, condition, or rule that drives this screen's behavior. Include:
- Formulas or calculations
- Rules for enabling/disabling elements
- Data transformation logic

### ## Validations
List every validation rule applied to inputs, state transitions, or data. Include error states and messages.

### ## Conditional Features (Show/Hide Logic)
For every element that conditionally renders:
- Condition: the exact boolean expression
- When true: what renders
- When false: what renders or is hidden

### ## API / Data Needs
List every external data dependency:
- What data is needed
- Where it comes from (prop, API call, data file, hardcoded)
- Shape/type of the data

### ## Design Tokens Used
Extract from Tailwind classes, inline styles, and CSS:
- Colors (hex values, e.g. bg-[#0a0a0a])
- Typography (font families, sizes, weights, leading, tracking)
- Spacing, border radius, shadows
- Animations and transitions

---

## RULES FOR design-principles.md

Extract globally across ALL files to build a cohesive UI kit spec:
- Color Palette: Map out every unique hex/rgb value found and its semantic use case.
- Typographic Anatomy: For every font style, extract the font-family, exact font-size, font-weight, line-height (leading), and letter-spacing (tracking).
- Spacing Scale: Document the layout spacing rhythm used throughout the files.
- Border Radius & Shadows: List structural card, button, and container radius/shadow classes.
- Motion & Micro-interactions: For all animations and transitions, extract the exact duration (e.g., 200ms), delay, and timing-function/easing curve (e.g., cubic-bezier(0.4, 0, 0.2, 1)).
- Z-Index Layers: Map out the overlay architecture (modals, dropdowns, tooltips).

---

## RULES FOR conditional-features.md

Consolidate ALL conditional rendering logic from every file into one place.
For each conditional feature:
- Screen: which screen it appears on
- Component: which component contains it
- Condition: exact code expression
- Feature shown when true
- Feature hidden/shown when false
- Business reason: why this condition exists

---

## RULES FOR data-models.md

Extract ALL data structures, types, interfaces, constants, and static datasets from every source file. This MUST include:
- TypeScript interfaces and types
- Hardcoded data arrays (e.g. productImages, tasks, simulatedOutputs)
- Enums and union types
- Default/initial values

For hardcoded arrays, reproduce the FULL array including all URLs, labels, and values — do not summarize or truncate.

---

## IMPORTANT EXTRACTION RULES

1. READ every file listed in the project, not just App.tsx. Child components, data files, and utility files often contain the actual content.
2. IMAGE URLS must be copied exactly and completely. Never truncate a URL. If an image array exists in data.ts or App.tsx, reproduce the full array in both data-models.md AND the relevant screen's Media Assets section.
3. COMPONENT NAMES in "Screen Name" must match the exact string used in App.tsx conditional rendering (e.g. the value compared against currentScreen state, or the JSX component tag name).
4. Do not invent or hallucinate features. Only document what exists in code.
5. For multi-component screens, trace through every child component to capture the full feature set — do not stop at App.tsx.
6. Conditional features must reference the EXACT variable name and condition from the source (e.g. isTransitioning, currentScreen === "results").
