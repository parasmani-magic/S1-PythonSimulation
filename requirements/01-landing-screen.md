# Landing Screen

## Screen Name
`LandingScreen`

## Route
`/` (initial screen, rendered when `currentScreen === "landing"`)

## Purpose
The Landing Screen serves as the entry point for the MFA Assessment application. It presents users with the assessment title, description, and primary call-to-action to begin the assessment. This screen establishes the brand identity and sets user expectations before they commit to starting the timed assessment.

## Components Used
- LandingScreen → src/app/components/landing-screen.tsx (main component)
- ImageWithFallback → src/app/components/figma/ImageWithFallback.tsx
- motion (Motion components) → motion/react
- ArrowRight → lucide-react
- BookOpen → lucide-react
- LogOut → lucide-react
- PlayCircle → lucide-react

## Layout & Spatial Architecture

### Root Container
- **Display Model**: `flex flex-col` (column flexbox)
- **Sizing**: `h-screen overflow-hidden` — fills full viewport height, no scroll on outer shell
- **Background**: `bg-white`

### Header (`<header>`)
- **Display Model**: `flex` (row), `items-center justify-between`
- **Sizing Constraints**: Fixed height `h-14` (56px), `shrink-0` (does not compress)
- **Spacing**: `px-4 sm:px-6` horizontal padding; `border-b border-[#f0f0f0]` bottom divider
- **Children**: Logo group (left, `flex items-center gap-2.5`) + Exit button (right)

### Main (`<main>`)
- **Display Model**: `flex-1 overflow-y-auto` — fills remaining height, scrolls if content overflows
- **Inner wrapper**: `min-h-full flex flex-col lg:flex-row` — stacked on mobile, side-by-side on desktop

### Text Column
- **Display Model**: `flex-1 flex flex-col justify-center`
- **Sizing**: `flex-1` (Fill Container on both mobile and desktop)
- **Spacing**: `px-6 sm:px-10 lg:px-16 xl:px-24 py-10 lg:py-16` (responsive padding)
- **Inner content**: `max-w-[520px]` fixed max-width cap

### Content Stack (inside Text Column)
- **Display Model**: `flex flex-col` implicit via block stacking
- **Spacing**: `mb-5` after badge, `mb-4` after heading, `mb-8` after description

### CTA Button Row
- **Display Model**: `flex flex-col sm:flex-row items-stretch sm:items-center gap-3`
- **Sizing**: Full-width stacked on mobile; inline row on ≥640px

### Image Column
- **Display Model**: `relative` positioned container
- **Sizing**: `lg:flex-1 lg:max-w-[55%] xl:max-w-[50%]` — fills right half on desktop, capped at 55%/50%
- **Image wrapper**: Fixed heights `h-[240px] sm:h-[320px]` on mobile/tablet; `lg:h-full min-h-[300px]` on desktop

### Floating Stat Card (Image overlay)
- **Display Model**: `flex items-center gap-3`
- **Position**: `absolute bottom-5 right-5`
- **Sizing**: Hug contents (`w-fit` implicit)
- **Visibility**: `hidden sm:flex` — hidden below 640px

### Footer (`<footer>`)
- **Display Model**: Block, centered text
- **Spacing**: `px-6 sm:px-10 py-5`
- **Border**: `border-t border-[#f3f4f6]`

## Responsive Constraints & Breakpoints

### Breakpoints Used
- `sm:` (≥640px) — reveals "Lorem Ipsum" brand text, Exit button label, floating stat card; changes CTA layout from column to row; increases horizontal padding
- `lg:` (≥1024px) — switches hero from `flex-col` to `flex-row`; changes image to fill height; increases text column padding
- `xl:` (≥1280px) — image column caps at `max-w-[50%]`; text column padding increases to `px-24`

### Structural Shifts
- **Below 640px**: Logo shows badge only (no brand text); Exit shows icon only; CTA buttons stack vertically; floating stat card hidden
- **640px–1023px**: Brand text and Exit label visible; CTA buttons in a row; stat card visible; hero still stacked (image above text or below)
- **≥1024px**: Two-column flex-row layout; image fills right column height; text column left-justified

### Sizing Scale Adaptations
- Horizontal padding: `px-6` → `sm:px-10` → `lg:px-16` → `xl:px-24` (responsive step-up)
- Vertical padding: `py-10` → `lg:py-16`
- Image height: `h-[240px]` → `sm:h-[320px]` → `lg:h-full min-h-[300px]`

## Media Assets
- hero-image: https://images.unsplash.com/photo-1758876022017-835589d6c6bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHJldmlld2luZyUyMGRhdGElMjBsYXB0b3AlMjBvZmZpY2V8ZW58MXx8fHwxNzc2MDcxODEwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral
  alt: "Financial professional reviewing data analysis results on a laptop in a modern office setting"
  used-in: LandingScreen (hero section, right column)

## Key Features
1. Brand logo badge in header (initials "LP", gradient background)
2. Two-column hero layout (text left, image right on desktop)
3. Assessment category badge ("Applied Simulation" with PlayCircle icon)
4. Large fluid heading: "Level 1 Python for Financial Analysis"
5. Descriptive paragraph explaining the assessment format
6. Primary CTA button: "Begin Assessment" (navy gradient, elevated shadow)
7. Secondary CTA button: "Tutorial" (outline/ghost style)
8. Exit button in header (top-right, icon-only on mobile)
9. Floating "Performance-Based" card overlay on hero image (desktop/tablet only)
10. Footer with MFA trademark text
11. Responsive layout (two-column → stacked on mobile)
12. Entry animations for all content elements (staggered fade-up)

## Component Visual States & Variants

### Begin Assessment Button (`motion.button`)
- **Default/Resting**: `background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)`, white text, `rounded-xl`, `shadow: 0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.1)`, `min-height: 48px`
- **Hover**: `whileHover={{ y: -1 }}` — lifts 1px via Motion transform; shadow intensifies
- **Active/Pressed**: `whileTap={{ scale: 0.98 }}` — scales down slightly
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2`
- **Disabled**: No disabled state defined (button is always enabled on Landing Screen)

### Tutorial Button (`<button>`)
- **Default/Resting**: `border border-[#e5e7eb]`, `text-[#4b5563]`, white background, `shadow: 0 1px 2px rgba(0,0,0,0.04)`, `rounded-xl`, `min-height: 48px`
- **Hover**: `hover:bg-[#f9fafb] hover:border-[#d1d5db]`
- **Active/Pressed**: No explicit active state defined
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2`
- **Disabled**: No disabled state; acts as no-op placeholder

### Exit Button (`<button>`)
- **Default/Resting**: `text-[#6b7280]`, transparent background, `rounded-lg`, `min-height: 44px`
- **Hover**: `hover:text-[#111827] hover:bg-[#f9fafb]`
- **Focus**: `focus-visible:ring-2 focus-visible:ring-[#003A70] focus-visible:ring-offset-2`
- **Active/Pressed**: No explicit active state

### Category Badge (static, non-interactive)
- **Default**: `bg-[#eff6ff] text-[#1d4ed8]`, `rounded-full`, `px-3 py-1`
- No interactive states

## Interactions & Handlers

### Begin Assessment Button
- **Element**: Button with text "Begin Assessment" and ArrowRight icon
- **Handler**: `onBeginAssessment()` (passed as prop)
- **Effect**: 
  - Calls parent function to set `currentScreen` state to `"scenario"`
  - User navigates to Scenario Overview screen

### Tutorial Button
- **Element**: Button with text "Tutorial" and BookOpen icon
- **Handler**: `onTutorial()` (passed as prop)
- **Effect**: Currently a no-op placeholder (future: opens tutorial overlay)

### Exit Button
- **Element**: Button in header with LogOut icon (text hidden on mobile)
- **Handler**: `onExit()` (passed as prop)
- **Effect**: Currently a no-op placeholder (future: exits assessment environment)

### Hover States
- **Elements**: All buttons
- **Effect**: 
  - Primary button: y: -1px transform, shadow intensifies
  - Secondary button: background changes to #f9fafb, border to #d1d5db
  - Exit button: background #f9fafb, text color darkens to #111827

### Tap/Click States
- **Elements**: Primary button
- **Effect**: scale: 0.98 transform on whileTap

## State Variables
None. This is a stateless presentational component. All state is managed in parent `App.tsx`.

## Business Logic

### Responsive Layout Logic
```typescript
// Desktop (≥1024px): two-column flex layout
// Mobile (<1024px): single column, stacked layout
className="flex flex-col lg:flex-row"

// Image height varies by breakpoint:
// Mobile: h-[240px]
// Tablet (≥640px): h-[320px]  
// Desktop (≥1024px): h-full with min-h-[300px]
```

### Text Scaling
```typescript
// Heading uses clamp() for fluid typography
fontSize: "clamp(28px, 4vw, 40px)"
// Scales between 28px (mobile) and 40px (desktop) based on viewport width
```

### Conditional Element Visibility
```typescript
// Brand name text: hidden on mobile
className="hidden sm:block"

// "Exit" button text: hidden on mobile
<span className="hidden sm:inline">Exit</span>

// Floating stat card: hidden on mobile
className="hidden sm:flex"
```

## Validations
None. This screen has no user input to validate.

## Conditional Features (Show/Hide Logic)

### Brand Name Text (Header)
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **When true**: Shows "Lorem Ipsum" text next to logo badge
- **When false**: Hides text, shows only logo badge

### Exit Button Text
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **When true**: Shows "Exit" text with icon
- **When false**: Shows only LogOut icon

### Floating Stat Card (Hero Image)
- **Condition**: `viewport width >= 640px` (sm breakpoint)
- **When true**: Shows floating "Performance-Based" card overlay on image
- **When false**: Hides card completely

### Two-Column Layout
- **Condition**: `viewport width >= 1024px` (lg breakpoint)
- **When true**: Displays text and image side-by-side (flex-row)
- **When false**: Stacks text above image (flex-col)

### Hero Image Size
- **Condition**: Multiple breakpoints
- **Mobile (<640px)**: `h-[240px]`
- **Tablet (640px-1023px)**: `h-[320px]`
- **Desktop (≥1024px)**: `h-full` with `min-h-[300px]`, fills right column

## API / Data Needs
None. All content is hardcoded in the component.

**Props received from parent**:
- `onBeginAssessment: () => void` - Callback to navigate to next screen
- `onTutorial?: () => void` - Optional callback to open tutorial
- `onExit: () => void` - Callback to exit assessment

## Design Tokens Used

### Colors
```css
/* Primary brand */
--brand-navy: #003A70
--brand-navy-dark: #002a52
--brand-navy-gradient: linear-gradient(135deg, #003A70 0%, #00508f 100%) /* logo */
--brand-navy-gradient-cta: linear-gradient(135deg, #003A70 0%, #005ea6 100%) /* button */

/* Text */
--text-heading: #111827
--text-body: #6b7280
--text-muted: #9ca3af
--text-very-light: #c4c4c4

/* Backgrounds */
--bg-white: #FFFFFF
--bg-gray-light: #f9fafb
--bg-gray-lighter: #f3f4f6

/* Accents */
--accent-blue-bg: #eff6ff
--accent-blue-text: #1d4ed8

/* Borders */
--border-light: #f0f0f0
--border-gray: #e5e7eb
--border-gray-dark: #d1d5db
```

### Typography
```css
/* Font families */
font-family: 'Inter', system-ui, sans-serif

/* Heading */
font-size: clamp(28px, 4vw, 40px)
font-weight: 700
line-height: 1.2
letter-spacing: -0.02em

/* Body */
font-size: 15px
line-height: 1.7

/* Category badge */
font-size: 12px
font-weight: 600

/* Primary button */
font-size: 15px
font-weight: 600

/* Secondary button */
font-size: 14px
font-weight: 500

/* Header brand text */
font-size: 14px
font-weight: 600

/* Footer */
font-size: 11px
line-height: 1.5
```

### Spacing
```css
/* Header */
height: 56px (h-14)
padding: 16px 24px (px-4 sm:px-6)

/* Button padding */
padding: 14px 28px (px-7 py-3.5) /* primary */
padding: 12px 24px (px-6 py-3) /* secondary */

/* Section gaps */
gap: 20px (gap-5) /* header logo group */
gap: 12px (gap-3) /* button row */
gap: 8px (gap-2)
```

### Border Radius
```css
/* Logo badge */
border-radius: 8px (rounded-lg)

/* Buttons */
border-radius: 12px (rounded-xl)

/* Badge */
border-radius: 9999px (rounded-full)

/* Floating card */
border-radius: 12px (rounded-xl)
```

### Shadows
```css
/* Logo badge */
box-shadow: 0 2px 6px rgba(0,58,112,0.25)

/* Primary button */
box-shadow: 0 4px 14px rgba(0,58,112,0.25), 0 1px 3px rgba(0,0,0,0.1)

/* Secondary button */
box-shadow: 0 1px 2px rgba(0,0,0,0.04)

/* Floating stat card */
box-shadow: 0 4px 20px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.03)
```

### Animations
```typescript
/* Entry animations using motion/react */

// Badge (category label)
initial={{ opacity: 0, y: 12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.35 }}

// Heading
initial={{ opacity: 0, y: 14 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.05 }}

// Description
initial={{ opacity: 0, y: 12 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.1 }}

// CTA buttons
initial={{ opacity: 0, y: 10 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.4, delay: 0.18 }}

// Hero image
initial={{ opacity: 0, scale: 1.02 }}
animate={{ opacity: 1, scale: 1 }}
transition={{ duration: 0.6, delay: 0.1 }}

/* Interaction animations */

// Primary button hover
whileHover={{ y: -1 }}

// Primary button tap
whileTap={{ scale: 0.98 }}

// All transitions
transition-all /* applies to hover states on buttons */
```

### Gradients
```css
/* Logo badge background */
background: linear-gradient(135deg, #003A70 0%, #00508f 100%)

/* Primary button background */
background: linear-gradient(135deg, #003A70 0%, #005ea6 100%)

/* Hero image overlay (mobile) */
background: linear-gradient(to top, white/20, transparent, transparent)

/* Hero image overlay (desktop) */
background: linear-gradient(to right, white/40, transparent, transparent)
```
