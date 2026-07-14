# MFA Assessment Application — Requirements Documentation

## Overview

This directory contains comprehensive technical requirements documentation for the MFA Assessment application. The documentation follows a technical extraction format, capturing exact component names, complete data structures, precise conditional logic, and extracted design tokens from the source code.

---

## Documentation Structure

### Screen-Specific Requirements

1. **[01-landing-screen.md](./01-landing-screen.md)**
   - **Screen Name**: `LandingScreen`
   - **Route**: `/` (initial screen)
   - **Purpose**: Entry point with assessment title, description, and primary CTA
   - **Key Features**: Two-column hero layout, MFA branding, responsive design
   - **Media Assets**: Unsplash hero image
   - **Components**: LandingScreen, ImageWithFallback, motion components

2. **[02-scenario-overview.md](./02-scenario-overview.md)**
   - **Screen Name**: `ScenarioOverview` (wraps `OptionB` component)
   - **Route**: `/overview` (rendered when `currentScreen === "scenario"`)
   - **Purpose**: Pre-assessment information in four accordion sections
   - **Key Features**: Progressive disclosure, launch unlock logic, vertical stepper
   - **Components**: ScenarioOverview, OptionB, AppHeader, ExitModal
   - **Data**: 4-section accordion with Skills, Structure, Criteria, Keys to Success

3. **[03-assessment-environment.md](./03-assessment-environment.md)**
   - **Screen Name**: Assessment Environment (composite workspace)
   - **Route**: `/assessment` (rendered when `currentScreen === "assessment"`)
   - **Purpose**: Interactive Python notebook simulation with code execution
   - **Key Features**: Task sidebar, code editor, output panels, notes, overview drawer
   - **Components**: HeaderV2, SidebarV2, TaskPanelV2, SubtaskBlockV2, NotesPanel, OverviewDrawer, TutorialOverlay, SubmitBar
   - **Data**: 5 tasks with 12 total subtasks, simulated code execution

4. **[04-results-screen.md](./04-results-screen.md)**
   - **Screen Name**: `ResultsScreen`
   - **Route**: `/results` (rendered when `currentScreen === "results"`)
   - **Purpose**: Performance feedback across three evaluation pillars
   - **Key Features**: Two-column scorecard, pillar tabs, retake flow, keyboard navigation
   - **Components**: ResultsScreen, RatingBadge
   - **Data**: 3 pillars with proficient/emerging ratings

### Cross-Cutting Documentation

5. **[design-principles.md](./design-principles.md)**
   - **Purpose**: Global design tokens, typography, spacing, colors, shadows, animations
   - **Contents**:
     - Font families (Inter, JetBrains Mono)
     - Complete color palette (brand, surface, text, accent, state colors)
     - Typography scale (font sizes, weights, line heights, letter spacing)
     - Spacing scale and padding shortcuts
     - Border radius values
     - Shadow/elevation system
     - Gradients (brand, surface, overlay)
     - Animation definitions (entry, accordion, modal, interaction)
     - Z-index layers
     - Component dimensions
     - Responsive breakpoints
     - Focus/accessibility styles

6. **[conditional-features.md](./conditional-features.md)**
   - **Purpose**: Consolidated show/hide logic across all screens
   - **Contents**:
     - Responsive visibility conditions (viewport breakpoints)
     - Set-based state conditions (visitedSections, expandedSections, expandedTasks)
     - Modal/overlay visibility (AnimatePresence patterns)
     - Button enabled/disabled states
     - Status-based rendering (idle/running/success/error)
     - Rating-based styling (proficient/emerging)
     - Screen routing logic
   - **Patterns**: Guard clauses, ternary styling, derived boolean states, enum-based conditionals

7. **[data-models.md](./data-models.md)**
   - **Purpose**: Complete data structures with FULL arrays (no summarization)
   - **Contents**:
     - TypeScript interfaces (Subtask, Task, PillarFeedback, SectionData)
     - simulatedOutputs map (12 complete entries)
     - initialTasks array (5 tasks, 12 subtasks with full code)
     - pillarData array (3 pillars with complete feedback)
     - resultMessages object (2 performance levels)
     - sectionData array (4 sections with nested content arrays)
     - Computed state formulas
     - Initial state values
     - Helper functions
     - Summary statistics

---

## Documentation Methodology

This documentation was generated using a **technical extraction format** with the following principles:

### 1. Component Names
- Use exact component names matching source code
- Include file paths for all components
- Document component hierarchies and composition

### 2. Layout & Spatial Architecture
- Extract Flexbox/Grid display models from Tailwind classes
- Document alignment, justification, spacing mechanics, and sizing constraints
- Distinguish between Hug Contents (w-fit), Fill Container (flex-1), and Fixed Dimensions

### 3. Responsive Constraints
- Document every breakpoint active on each screen
- Describe structural shifts (flex-col → flex-row, show/hide, padding changes)
- Note sizing scale adaptations across viewport widths

### 4. Media Assets
- Extract complete URLs (never truncated)
- Include query parameters and utm tags
- Provide alt text and usage context
- List all imports (raster images via `figma:asset`, SVGs via relative paths)

### 5. Component Visual States
- Document Default/Resting, Hover, Active/Pressed, Focus, Disabled, and Error/Success states
- Extract exact Tailwind and inline style values for each state
- Cover all interactive elements (buttons, inputs, tabs, toggles)

### 6. State Variables
- Document with TypeScript types
- Specify initial values
- Explain purpose and mutations
- Include derived/computed state

### 7. Conditional Logic
- Extract actual boolean expressions from code
- Document all show/hide conditions
- Provide code examples for complex logic
- List all affected elements and their states

### 8. Design Tokens
- Extract from inline styles and Tailwind classes
- Organize by category (colors, typography, spacing, etc.)
- Include calculated values (e.g., `calc(var(--radius) + 4px)`)
- Document responsive breakpoints and usage patterns

### 9. Data Structures
- Reproduce FULL arrays (not summarized)
- Include all nested objects and properties
- Preserve exact string values
- Document array lengths and statistics

### 10. Business Logic
- Include actual code snippets
- Document guard clauses and validations
- Explain formulas and calculations
- Provide handler function signatures

---

## File Organization

```
requirements/
├── README.md                         # This file (index and overview)
├── 01-landing-screen.md              # Landing screen specifications
├── 02-scenario-overview.md           # Scenario overview screen specifications
├── 03-assessment-environment.md      # Assessment workspace specifications
├── 04-results-screen.md              # Results feedback screen specifications
├── design-principles.md              # Global design system tokens
├── conditional-features.md           # Show/hide logic consolidation
└── data-models.md                    # Complete data structures
```

---

## Quick Reference

### Screen Flow
```
Landing (/)
  ↓ "Begin Assessment"
Scenario Overview (/overview)
  ↓ "Launch Simulation" (after reviewing all 4 sections)
Assessment Environment (/assessment)
  ↓ "Submit Assessment" (after completing all 12 subtasks)
Results (/results)
  ↓ "Retake Assessment" → back to Scenario Overview
  ↓ "Exit" → placeholder
```

### Data Summary
- **Total Screens**: 4 (landing, scenario, assessment, results)
- **Total Tasks**: 5
- **Total Subtasks**: 12
- **Total Accordion Sections**: 4
- **Total Feedback Pillars**: 3
- **Total Simulated Outputs**: 12
- **Performance Levels**: 2 (emerging, proficient)

### Component Count
- **Total Component Files**: ~20+
- **Shared Components**: AppHeader, ExitModal, ProgressBar, Bullet
- **Screen Components**: LandingScreen, ScenarioOverview, OptionB, ResultsScreen
- **Assessment Components**: HeaderV2, SidebarV2, TaskPanelV2, SubtaskBlockV2, NotesPanel, OverviewDrawer, TutorialOverlay, SubmitBar, OutputBox

### Technology Stack
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Motion (Framer Motion)
- **Icons**: Lucide React
- **State**: React hooks (useState, useRef, useMemo, useCallback)
- **Fonts**: Inter (UI), JetBrains Mono (code)

---

## Usage Guidelines

### For Developers
1. Read screen-specific documentation for component specifications
2. Reference design-principles.md for token values
3. Check conditional-features.md for show/hide logic
4. Use data-models.md for exact data structure shapes

### For Designers
1. Review design-principles.md for design system
2. Check screen documentation for layouts and responsive behavior
3. Reference conditional-features.md for interactive states

### For QA/Testing
1. Use conditional-features.md to identify all test scenarios
2. Reference data-models.md for data permutations
3. Check screen documentation for user flows and interactions

---

## Maintenance

When updating the application:

1. **Adding a new screen**:
   - Create `0X-screen-name.md` following the template structure
   - Add entry to this README
   - Update screen flow diagram

2. **Modifying design tokens**:
   - Update design-principles.md with new/changed tokens
   - Update affected screen documentation

3. **Changing data structures**:
   - Update data-models.md with complete new structure
   - Update affected screen documentation

4. **Adding conditional logic**:
   - Document in conditional-features.md
   - Update affected screen documentation

---

## Related Files

### Source Code References
- **Main App**: `/src/app/App.tsx`
- **Data Models**: `/src/app/components/data.ts`
- **Shared Tokens**: `/src/app/components/overview-options/shared.tsx`
- **Styles**: `/src/styles/theme.css`, `/src/styles/fonts.css`

### Component Directories
- **Landing**: `/src/app/components/landing-screen.tsx`
- **Scenario**: `/src/app/components/scenario-overview.tsx`, `/src/app/components/overview-options/`
- **Assessment**: `/src/app/components/header-v2.tsx`, `/src/app/components/sidebar-v2.tsx`, `/src/app/components/task-panel-v2.tsx`, etc.
- **Results**: `/src/app/components/results-screen.tsx`

---

## Version History

- **v1.0** — Initial technical extraction documentation
  - Complete screen specifications (4 screens)
  - Global design principles
  - Consolidated conditional features
  - Complete data models
  - Generated from source code as of 2026-04-29

---

## Contact & Support

For questions about this documentation or the application:
- Review the specific documentation file for your area of interest
- Check conditional-features.md for behavior clarifications
- Reference data-models.md for data structure questions
- Consult design-principles.md for design system usage

---

**Last Updated**: May 29, 2026
**Documentation Format**: Technical Extraction (v2 — added Layout & Spatial Architecture, Responsive Constraints & Breakpoints, Component Visual States & Variants sections to all screen files)
**Application**: MFA Assessment — Level 1 Python for Financial Analysis
