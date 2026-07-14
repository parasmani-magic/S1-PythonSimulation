# Design Principles & Global Design Tokens

## Purpose
This document consolidates all design tokens, typography, spacing, colors, shadows, animations, and other design system primitives used across the MFA Assessment application. These tokens ensure visual consistency and maintainability across all screens.

## Font Families

### Primary UI Font
```css
font-family: 'Inter', system-ui, sans-serif
```
- **Usage**: All UI elements (headings, body text, buttons, labels, navigation)
- **Imported from**: `/src/styles/fonts.css`
- **Import URL**: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap`
- **Weights used**:
  - 400: Normal body text, regular UI elements
  - 500: Medium weight for labels, secondary buttons
  - 600: Semi-bold for headings, primary buttons
  - 700: Bold for major headings, emphasis

### Code/Monospace Font
```css
font-family: 'JetBrains Mono', monospace
```
- **Usage**: Code editors, code blocks, terminal output, syntax highlighting
- **Imported from**: `/src/styles/fonts.css`
- **Import URL**: `https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap`
- **Weights used**:
  - 400: Code content
  - 500: Code emphasis

## Color Palette

### Brand Colors (MFA Institute)
```css
/* Navy primary */
--brand-navy: #003A70
--brand-navy-dark: #002a52
--brand-navy-light: #005ea6
--accent-navy: #003A70
--accent-navy-light: #005ea6

/* Navy gradient (primary CTAs) */
background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)
```

### Surface Colors
```css
/* Page backgrounds */
--surface-page: #f8f9fb
--background: #ffffff
--surface-card: #ffffff
--surface-card-hover: #fafbfc

/* Assessment environment backgrounds */
--bg-assessment: #f0f2f5
--bg-assessment-gradient: linear-gradient(180deg, #f0f2f5 0%, #e8ebf0 100%)

/* Sidebar/panel backgrounds */
--sidebar-bg: linear-gradient(to bottom, #f0f4ff 0%, #f8f9fb 100%)
--bg-white: #FFFFFF
--bg-gray-light: #f9fafb
--bg-gray-lighter: #f3f4f6
```

### Text Colors
```css
/* Primary text */
--text-primary: #111827
--text-heading: #111827
--foreground: oklch(0.145 0 0) /* ~#111827 */

/* Secondary text */
--text-secondary: #4b5563
--text-body: #6b7280

/* Muted/helper text */
--text-muted: #6b7280
--text-helper: #9ca3af
--muted-foreground: #717182

/* Disabled text */
--text-disabled: #9ca3af
--disabled-text: #9ca3af

/* Very light text (footer, copyright) */
--text-very-light: #c4c4c4
```

### Accent Colors

#### Blue Accent (Primary)
```css
--accent-blue: #2563eb
--accent-blue-light: #eff6ff
--accent-blue-border: #bfdbfe
--accent-blue-bg: #eff6ff
--accent-blue-text: #1d4ed8
--accent-blue-dark: #1e40af
```

#### Purple Accent
```css
--accent-purple: #7c3aed
--accent-purple-light: #f5f3ff
--accent-purple-border: #ddd6fe
```

#### Teal Accent
```css
--accent-teal: #0891b2
--accent-teal-light: #ecfeff
--accent-teal-border: #a5f3fc
```

#### Amber/Orange Accent
```css
--accent-amber: #d97706
--accent-amber-light: #fffbeb
--accent-amber-border: #fde68a

/* Orange focus-next feedback */
--focus-orange: #ea580c
--focus-orange-light: #fff7ed
--focus-orange-dark: #c2410c
```

### State Colors

#### Success/Proficient
```css
--success: #16a34a
--success-bg: #f0fdf4
--success-light: #dcfce7
--success-lighter: #bbf7d0
--success-border: #bbf7d0
--success-dark: #15803d
--success-gradient: linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)
```

#### Warning/Emerging
```css
--warning: #fbbf24
--warning-bg: #fff7ed
--warning-light: #ffedd5
--warning-border: #fed7aa
--warning-dark: #c2410c
--warning-gradient: linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)
```

#### Error/Danger
```css
--danger: #dc2626
--danger-bg: #fef2f2
--destructive: #d4183d
--destructive-foreground: #ffffff
--error-light: #f87171
--error-dark: #b91c1c
```

#### Info
```css
--info-bg: #eff6ff
--info-border: #bfdbfe
--info-text: #1e40af
--info-icon: #2563eb
```

### Border Colors
```css
--border-light: #e5e7eb
--border-medium: #d1d5db
--border-gray: #e5e7eb
--border-gray-dark: #d1d5db
--border-very-light: #f0f0f0
--border: rgba(0, 0, 0, 0.1)
```

### Dark Theme Colors (Header, Modals)
```css
/* Dark header backgrounds */
--header-dark-bg: linear-gradient(180deg, #0f1729 0%, #131d33 100%)
--header-dark-border: rgba(255,255,255,0.06)

/* Dark modal backgrounds */
--modal-dark-bg: #1e293b
--modal-dark-border: #334155
--modal-dark-text: #f1f5f9
--modal-dark-text-muted: #94a3b8
--modal-dark-text-secondary: #64748b

/* Dark UI elements */
--dark-hover: #1e293b
--dark-separator: #334155
```

### Disabled/Inactive Colors
```css
--disabled-bg: #f3f4f6
--disabled-bg-alt: #e5e7eb
--disabled-text: #9ca3af
--disabled-border: #e5e7eb
```

### Input/Form Colors
```css
--input: transparent
--input-background: #f3f3f5
--switch-background: #cbced4
```

### Chart Colors
```css
/* Light mode */
--chart-1: oklch(0.646 0.222 41.116)
--chart-2: oklch(0.6 0.118 184.704)
--chart-3: oklch(0.398 0.07 227.392)
--chart-4: oklch(0.828 0.189 84.429)
--chart-5: oklch(0.769 0.188 70.08)

/* Dark mode */
--chart-1-dark: oklch(0.488 0.243 264.376)
--chart-2-dark: oklch(0.696 0.17 162.48)
--chart-3-dark: oklch(0.769 0.188 70.08)
--chart-4-dark: oklch(0.627 0.265 303.9)
--chart-5-dark: oklch(0.645 0.246 16.439)
```

## Typography Scale

### Font Sizes
```css
/* Fluid heading (Landing) */
font-size: clamp(28px, 4vw, 40px) /* scales 28px → 40px */

/* Fixed sizes */
--text-2xl: 24px    /* h1, major headings */
--text-xl: 18px     /* h2, section headings */
--text-lg: 16px     /* h3, sub-headings */
--text-base: 15px   /* body text, descriptions */
--text-sm: 14px     /* buttons, labels */
--text-xs: 13px     /* helper text, secondary UI */
--text-xxs: 12px    /* badges, metadata */
--text-xxxs: 11px   /* footer, timestamps */
--text-xxxxs: 10px  /* uppercase labels */
--text-xxxxxs: 9.5px /* tiny labels */
```

### Font Weights
```css
--font-weight-normal: 400
--font-weight-medium: 500
--font-weight-semibold: 600
--font-weight-bold: 700
--font-weight-extrabold: 800
```

### Line Heights
```css
--line-height-tight: 1.2
--line-height-normal: 1.5
--line-height-relaxed: 1.6
--line-height-loose: 1.7
--line-height-very-loose: 1.75
```

### Letter Spacing
```css
--letter-spacing-tight: -0.02em
--letter-spacing-normal: 0
--letter-spacing-wide: 0.5px
--letter-spacing-wider: 0.6px
--letter-spacing-widest: 0.025em  /* uppercase labels */
```

## Spacing Scale

### Base Unit System
```css
--spacing-xs: 4px
--spacing-sm: 8px
--spacing-md: 16px
--spacing-lg: 24px
--spacing-xl: 32px
--spacing-xxl: 48px
```

### Padding Shortcuts
```css
/* Common padding patterns */
px-3: 12px horizontal    /* ~3 * 4px */
py-2: 8px vertical       /* ~2 * 4px */
px-4: 16px horizontal    /* ~4 * 4px */
py-3: 12px vertical      /* ~3 * 4px */
px-5: 20px horizontal    /* ~5 * 4px */
py-4: 16px vertical      /* ~4 * 4px */
px-6: 24px horizontal    /* ~6 * 4px */
py-5: 20px vertical      /* ~5 * 4px */
px-7: 28px horizontal    /* ~7 * 4px */
py-6: 24px vertical      /* ~6 * 4px */
```

### Gap Spacing
```css
gap-1: 4px
gap-1.5: 6px
gap-2: 8px
gap-2.5: 10px
gap-3: 12px
gap-5: 20px
```

## Border Radius

### Calculated from --radius (0.625rem = 10px base)
```css
--radius: 0.625rem  /* 10px base */
--radius-sm: calc(var(--radius) - 4px)  /* 6px */
--radius-md: calc(var(--radius) - 2px)  /* 8px */
--radius-lg: var(--radius)              /* 10px */
--radius-xl: calc(var(--radius) + 4px)  /* 14px */
```

### Fixed Radius Values (Component Overrides)
```css
/* Commonly used fixed values */
rounded-md: 6px
rounded-lg: 8px
rounded-xl: 12px
rounded-2xl: 16px
rounded-3xl: 20px
rounded-full: 9999px  /* pills, badges */
```

## Shadows & Elevation

### Elevation System
```css
/* Light shadows (from tokens) */
--elevation-sm: 0 1px 2px rgba(0,0,0,0.04), 0 0 0 1px rgba(0,0,0,0.02)
--elevation-md: 0 2px 12px rgba(0,0,0,0.05), 0 0 0 1px rgba(0,0,0,0.02)
--elevation-lg: 0 4px 20px rgba(0,0,0,0.07), 0 0 0 1px rgba(0,0,0,0.02)
--elevation-xl: 0 8px 32px rgba(0,0,0,0.12)

/* Component-specific shadows */
/* MFA logo badge */
box-shadow: 0 2px 6px rgba(0,58,112,0.25)
box-shadow: 0 2px 6px rgba(0,58,112,0.3)
box-shadow: 0 2px 6px rgba(0,58,112,0.4)

/* Primary button */
box-shadow: 0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.1)
box-shadow: 0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.08)

/* Secondary button */
box-shadow: 0 1px 2px rgba(0,0,0,0.04)

/* Floating card */
box-shadow: 0 4px 20px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)

/* Header bar */
box-shadow: 0 1px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.02)

/* Modal/dialog */
box-shadow: 0 8px 32px rgba(0,0,0,0.12)  /* shadow-2xl */

/* Active tab/card */
box-shadow: 0 2px 8px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.02)

/* Info callout */
box-shadow: 0 1px 2px rgba(0,0,0,0.03)

/* Pillar badge boxes */
box-shadow: 0 2px 6px rgba(22,163,74,0.12)   /* success */
box-shadow: 0 2px 6px rgba(234,88,12,0.12)   /* warning */

/* Feedback sections */
box-shadow: 0 1px 4px rgba(22,163,74,0.06)   /* success */
box-shadow: 0 1px 4px rgba(234,88,12,0.06)   /* warning */
```

## Gradients

### Brand Gradients
```css
/* MFA logo background */
background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)
background: linear-gradient(135deg, #003A70 0%, #00508f 100%)

/* Primary button background */
background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)
background: linear-gradient(135deg, #003A70 0%, #2563eb 100%)

/* Launch button (OptionB) */
background: linear-gradient(135deg, #003A70 0%, #2563eb 100%)

/* Accent line under header */
background: linear-gradient(90deg, #003A70 0%, #2563eb 30%, #0ea5e9 60%, #003A70 100%)
background: linear-gradient(90deg, #003A70 0%, #2563eb 40%, #0ea5e9 70%, #003A70 100%)
```

### Surface Gradients
```css
/* Desktop sidebar background (OptionB) */
background: linear-gradient(to bottom, #f0f4ff 0%, #f8f9fb 100%)

/* Results screen page background */
background: linear-gradient(180deg, #f0f2f5 0%, #e8ebf0 100%)

/* Dark header background */
background: linear-gradient(180deg, #0f1729 0%, #131d33 100%)
```

### Image Overlay Gradients
```css
/* Hero image overlay (mobile) */
background: linear-gradient(to top, white/20, transparent, transparent)

/* Hero image overlay (desktop) */
background: linear-gradient(to right, white/40, transparent, transparent)
```

### Performance Badge Gradients (Results)
```css
/* Proficient scorecard */
background: linear-gradient(135deg, #065f46 0%, #047857 50%, #059669 100%)

/* Emerging scorecard */
background: linear-gradient(135deg, #7c2d12 0%, #c2410c 50%, #ea580c 100%)

/* Pillar detail icon backgrounds */
background: linear-gradient(to br, #dcfce7, #bbf7d0)  /* proficient */
background: linear-gradient(to br, #fff7ed, #fed7aa)  /* emerging */
```

### Feedback Section Gradients
```css
/* "What went well" header */
background: linear-gradient(to right, #f0fdf4, #dcfce7)

/* "What to focus on next" header */
background: linear-gradient(to right, #fff7ed, #ffedd5)
```

## Animations & Transitions

### Entry Animations (Motion Components)

#### Badge/Label Entry
```typescript
initial={{ opacity: 0, y: 12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.35 }}
```

#### Heading Entry
```typescript
initial={{ opacity: 0, y: 14 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.05 }}
```

#### Description Entry
```typescript
initial={{ opacity: 0, y: 12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.1 }}
```

#### CTA Buttons Entry
```typescript
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.18 }}
```

#### Hero Image Entry
```typescript
initial={{ opacity: 0, scale: 1.02 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.6, delay: 0.1 }}
```

#### Page Title Entry (Results)
```typescript
initial={{ opacity: 0, y: 16 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.35 }}
```

#### Accordion Cards (Staggered)
```typescript
initial={{ opacity: 0, y: 14 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.3, delay: 0.1 + idx * 0.06 }}
```

### Accordion/Collapse Animations

#### Content Expand/Collapse
```typescript
initial={{ height: 0, opacity: 0 }}
animate={{ height: "auto", opacity: 1 }}
exit={{ height: 0, opacity: 0 }}
transition={{ duration: 0.25, ease: "easeInOut" }}
```

#### Chevron Rotation
```typescript
animate={{ rotate: isExpanded ? 180 : 0 }}
transition={{ duration: 0.2 }}
```

### Progress Dot Animation
```typescript
animate={{ backgroundColor: visited ? "#2563eb" : "#e5e7eb" }}
transition={{ duration: 0.3 }}
```

### Button Unlock Animation
```typescript
initial={{ opacity: 0, scale: 0.9 }}
animate={{ opacity: 1, scale: 1 }}
```

### Launch Button Launching State
```typescript
/* Rocket icon spinning */
animate={{ rotate: 360 }}
transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
```

### Modal Animations

#### Overlay
```typescript
initial={{ opacity: 0 }}
animate={{ opacity: 1 }}
exit={{ opacity: 0 }}
```

#### Dialog
```typescript
initial={{ opacity: 0, scale: 0.95, y: 10 }}
animate={{ opacity: 1, scale: 1, y: 0 }}
exit={{ opacity: 0, scale: 0.95, y: 10 }}
transition={{ duration: 0.15 }}
```

### Tab Panel Transitions
```typescript
initial={{ opacity: 0, x: 12 }}
animate={{ opacity: 1, x: 0 }}
exit={{ opacity: 0, x: -8 }}
transition={{ duration: 0.2 }}
```

### Icon Badge Bounce (Results)
```typescript
initial={{ scale: 0 }}
animate={{ scale: 1 }}
transition={{
  type: "spring",
  damping: 12,
  stiffness: 200,
  delay: 0.2,
}}
```

### Interaction Animations

#### Primary Button Hover
```typescript
whileHover={{ y: -1 }}
```

#### Primary Button Tap
```typescript
whileTap={{ scale: 0.98 }}
```

#### Tab Hover (Inactive Only)
```typescript
whileHover={isActive ? {} : { x: 2 }}
```

### CSS Transitions
```css
/* All transitions (hover states) */
transition-all /* duration: 0.15s - 0.25s default */
```

## Z-Index Layers

### Layering System
```css
--z-base: 0             /* Normal content */
--z-dropdown: 10        /* Dropdowns, popovers */
--z-sticky: 20          /* Sticky headers, footers */
--z-header: 50          /* Header bars */
--z-sidebar: 40         /* Side panels */
--z-drawer: 60          /* Side drawers */
--z-modal: 100          /* Modals, overlays */
--z-toast: 200          /* Toast notifications */
```

### Component-Specific Z-Index
```css
/* Header */
z-index: 50 (relative)

/* Accent line */
z-index: 50 (relative)

/* Modal overlay */
z-index: 100

/* Notes panel */
z-index: 60

/* Overview drawer */
z-index: 60

/* Tutorial overlay */
z-index: 100
```

## Component-Specific Dimensions

### Header Heights
```css
/* Landing header */
height: 56px (h-14, ~14 * 4px)

/* Assessment header (HeaderV2) */
height: 52px

/* Results header */
height: 52px

/* AppHeader (OptionB) */
height: 56px (14 * 4px)
```

### Sidebar/Panel Widths
```css
/* Desktop sidebar (OptionB) */
width: 360px

/* Overview drawer */
width: 360px

/* Notes panel */
width: 340px

/* Results left column */
width: 320px (lg)
width: 340px (xl)
```

### Button Minimum Heights (Tap Targets)
```css
/* Primary buttons */
min-height: 48px

/* Secondary buttons */
min-height: 44px

/* Header buttons */
min-height: 44px
```

### Accordion Section Cards
```css
border-radius: 12px (rounded-xl)
border: 1px solid
background: white
```

### Section Icon Container
```css
width: 36px (w-9)
height: 36px (h-9)
border-radius: 8px (rounded-lg)
```

### Mobile Bottom Card (OptionB)
```css
background: white
border-radius: 24px (rounded-2xl)
border: 1px solid #e5e7eb
padding: 20px (px-5 py-5)
```

### Floating Stat Card (Landing)
```css
border-radius: 12px (rounded-xl)
padding: 12px 16px (px-4 py-3)
```

## Backdrop Blur Effects

```css
/* Modal overlays */
backdrop-blur-sm  /* ~4px blur */

/* Floating cards */
backdrop-blur-sm  /* when bg is white/95 or similar transparency */
```

## Pattern Overlays

```css
/* Subtle dot pattern (Results scorecard) */
background-image: radial-gradient(circle at 20% 50%, white 1px, transparent 1px), 
                  radial-gradient(circle at 80% 50%, white 1px, transparent 1px)
background-size: 20px 20px
opacity: 0.05
```

## Scrollbar Styling

```css
/* Thin scrollbars */
scrollbar-width: thin
```

## Focus/Accessibility Styles

### Focus Ring
```css
--ring: oklch(0.708 0 0)
--ring-offset: 2px

/* Focus visible state */
focus:outline-none
focus-visible:ring-2
focus-visible:ring-[#003A70]
focus-visible:ring-offset-2
```

### Outline
```css
outline-ring/50  /* 50% opacity ring color */
```

## Responsive Breakpoints

### Tailwind Default Breakpoints
```css
/* sm: Small devices (≥640px) */
sm: 640px

/* md: Medium devices (≥768px) */
md: 768px

/* lg: Large devices (≥1024px) */
lg: 1024px

/* xl: Extra large devices (≥1280px) */
xl: 1280px

/* 2xl: 2X large devices (≥1536px) */
2xl: 1536px
```

### Common Usage Patterns
```typescript
// Show MFA Institute text on ≥640px
className="hidden sm:block"

// Show Exit text on ≥640px
<span className="hidden sm:inline">Exit</span>

// Show floating stat card on ≥640px
className="hidden sm:flex"

// Two-column layout on ≥1024px
className="flex flex-col lg:flex-row"

// Desktop sidebar on ≥1024px (OptionB)
viewport width >= 1024px ? show sidebar : hide sidebar
```

## Text Transform & Uppercase Labels

```css
/* Uppercase micro labels */
text-transform: uppercase
letter-spacing: widest (0.025em)
font-size: 10px
font-weight: 700
```

### Common Uppercase Label Pattern
```typescript
className="text-[#9ca3af] uppercase tracking-widest"
style={{ fontSize: "10px", fontWeight: 700 }}
```

## Opacity Levels

```css
/* Background overlays */
opacity: 0.05  /* subtle pattern overlays */
opacity: 0.5   /* modal backdrop (black/50) */

/* Text transparency */
opacity: 0.6   /* secondary text on dark backgrounds (white/60) */
opacity: 0.7   /* muted text on dark backgrounds (white/70) */

/* Background transparency */
bg-white/95    /* 95% opaque white */
bg-white/90    /* 90% opaque white */
bg-white/50    /* 50% opaque white */
bg-white/40    /* 40% opaque white */
bg-white/20    /* 20% opaque white */
bg-white/15    /* 15% opaque white */
bg-white/10    /* 10% opaque white */
```

## Icon Sizes

### Lucide React Icon Sizes
```typescript
/* Tiny icons */
size={12}  /* badges, micro UI */
size={13}  /* small badges */
size={14}  /* standard small icons */
size={15}  /* buttons, inline icons */
size={16}  /* default size */

/* Medium icons */
size={18}
size={20}  /* modal headers */

/* Large icons */
size={24}  /* feature icons, major CTAs */
```

### Icon Stroke Widths
```typescript
strokeWidth={2}     /* default */
strokeWidth={2.5}   /* emphasis */
```

## Design Principles Summary

1. **Consistency**: Use token values from this document rather than hardcoded values
2. **Accessibility**: Maintain 4.5:1 contrast ratios, 44px minimum tap targets
3. **Responsiveness**: Mobile-first approach, test all breakpoints
4. **Motion**: Use motion/react for smooth, purposeful animations
5. **Hierarchy**: Clear visual hierarchy through size, weight, color
6. **Feedback**: Visual feedback for all interactive states (hover, focus, active, disabled)
7. **Progressive Disclosure**: Accordion patterns, modals, drawers for complex information
8. **Brand Alignment**: MFA navy (#003A70) as primary brand color throughout
9. **Performance**: Prefer CSS transitions over JS animations when possible
10. **Maintainability**: Extract repeated patterns into reusable components
