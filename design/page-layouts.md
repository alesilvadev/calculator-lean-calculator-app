# Calculator-Lean Page Layouts

**Document Version:** 1.0
**Last Updated:** 2026-02-17
**Status:** Ready for Implementation
**Target Audience:** Frontend Developers

---

## 📋 Table of Contents

1. [Page Overview](#page-overview)
2. [Mobile Layout (320px - 767px)](#mobile-layout-320px---767px)
3. [Tablet Layout (768px - 1023px)](#tablet-layout-768px---1023px)
4. [Desktop Layout (1024px+)](#desktop-layout-1024px)
5. [Responsive Behavior](#responsive-behavior)
6. [Safe Areas & Viewports](#safe-areas--viewports)
7. [Layout Specifications](#layout-specifications)

---

## Page Overview

### Application Structure

The calculator-lean application is a **single-page application (SPA)** with one primary view/page.

**Pages in Application:**
1. **Calculator Page** (index) - The main and only page

**No Additional Pages:**
- No separate settings page
- No help/documentation page
- No result history page
- Simple, focused UI

### Page Flow

```
Entry Point
    │
    ├─ URL: / (root)
    │
    └─ Calculator Page (App.tsx)
        │
        ├─ Header: "Calculator"
        ├─ Input Section
        ├─ Operation Selection
        ├─ Action Buttons
        └─ Result Display (conditional)
```

### Device Targeting

| Device | Width | Primary Use | Optimization |
|--------|-------|------------|--------------|
| **Mobile Phone** | 320px - 767px | Primary target | Touch-optimized, full-width |
| **Tablet** | 768px - 1023px | Secondary target | Balanced layout |
| **Desktop/Laptop** | 1024px+ | Tertiary target | Centered, constrained width |
| **Wide Monitors** | 1280px+ | Edge case | Centered, constrained width |

---

## Mobile Layout (320px - 767px)

### Overview

Mobile-first responsive design. All content is full-width with appropriate padding. Touch targets are large and easy to tap.

### Viewport Configuration

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```

**Settings:**
- `width=device-width` - Use device width as viewport
- `initial-scale=1.0` - Start at 100% zoom
- `viewport-fit=cover` - Use safe area on notched devices
- No `user-scalable=no` - Allow pinch zoom for accessibility

### Layout Structure

```
┌─────────────────────────────────────────┐
│ Device Status Bar (system)              │
├─────────────────────────────────────────┤
│                                         │
│ Padding: 16px (p-4)                   │
│                                         │
│  ┌───────────────────────────────────┐ │
│  │ Card (rounded-xl, shadow-lg)      │ │
│  │                                   │ │
│  │ Padding: 20px (p-5)              │ │
│  │                                   │ │
│  │ H1: "Calculator"                 │ │
│  │ (24px font, mb-8)                │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Input Section               │  │ │
│  │ │ - First Number              │  │ │
│  │ │ - Second Number             │  │ │
│  │ └─────────────────────────────┘  │ │
│  │ mt-6 (24px space)                │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Operation Buttons (flex)    │  │ │
│  │ │ [➕ Add]  [➖ Subtract]     │  │ │
│  │ │ gap-3 (12px)               │  │ │
│  │ └─────────────────────────────┘  │ │
│  │ mt-6 (24px space)                │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Action Buttons (flex)       │  │ │
│  │ │ [Calculate] [Clear]         │  │ │
│  │ │ gap-3 (12px)               │  │ │
│  │ └─────────────────────────────┘  │ │
│  │ mt-6 (24px space)                │ │
│  │                                   │ │
│  │ ┌─────────────────────────────┐  │ │
│  │ │ Result Display (conditional)│  │ │
│  │ │ = 42                        │  │ │
│  │ └─────────────────────────────┘  │ │
│  │                                   │ │
│  └───────────────────────────────────┘ │
│                                         │
│ Padding: 16px (p-4)                   │
│                                         │
├─────────────────────────────────────────┤
│ Virtual Keyboard Area (on input focus)  │
│ System controls keyboard                │
└─────────────────────────────────────────┘
```

### Mobile Specifications

#### Screen Dimensions
- **Min Width:** 320px
- **Max Width:** 767px
- **Viewport Height:** Varies (typically 568px to 800px)
- **Safe Area:** Full width minus status bar + safe area insets
- **Notch Consideration:** viewport-fit=cover handles notches

#### Container Sizing
```
Body/App Container:
  - Width: 100vw (full viewport width)
  - Height: 100vh (full viewport height)
  - No horizontal overflow
  - No scrolling (except system keyboard)

Padding (Outer):
  - Horizontal: 16px (p-4) on each side
  - Vertical: 16px (p-4) top and bottom
  - Total width available: 100% - 32px

Card Container:
  - Width: 100% (fills available width)
  - Width with padding: width - 32px
  - Max width: 288px (on 320px device: 320 - 32 = 288)
  - Margin: auto (centered)
  - Padding: 20px (p-5)
  - Border Radius: 12px (rounded-xl)
  - Shadow: shadow-lg
```

#### Typography (Mobile)
```
Title ("Calculator"):
  - Font Size: 24px (text-2xl)
  - Line Height: 32px
  - Font Weight: 700 (bold)
  - Margin Bottom: 32px (mb-8)
  - Text Align: center

Labels:
  - Font Size: 14px (text-sm)
  - Font Weight: 500 (medium)
  - Margin Bottom: 8px (mb-2)

Input Text:
  - Font Size: 16px (text-base) ← Prevents zoom on iOS
  - Font Weight: 500 (medium)

Button Text:
  - Font Size: 16px (text-base)
  - Font Weight: 600 (semibold)

Helper/Error Text:
  - Font Size: 12px (text-xs)
  - Margin Top: 4px (mt-1)

Result Text:
  - Font Size: 24px (text-2xl)
  - Font Weight: 600 (semibold)
```

#### Component Sizing (Mobile)
```
NumberInput:
  - Height: 40px
  - Padding: 12px vertical, 16px horizontal (py-3 px-4)
  - Border: 2px
  - Border Radius: 8px (rounded-lg)
  - Width: 100% (w-full)
  - Margin Bottom (between inputs): 16px (mt-4)

OperationButton:
  - Height: 40px
  - Padding: 12px vertical, 16px horizontal (py-3 px-4)
  - Flex: 1 (equal width split)
  - Gap: 12px (gap-3) between buttons
  - Border Radius: 8px (rounded-lg)

ActionButton:
  - Height: 40px
  - Padding: 12px vertical, 16px horizontal (py-3 px-4)
  - Flex: 1 (equal width split)
  - Gap: 12px (gap-3) between buttons
  - Border Radius: 8px (rounded-lg)

ResultDisplay:
  - Margin Top: 24px (mt-6)
  - Padding: 24px (p-6)
  - Font Size: 24px (text-2xl)
  - Text Align: center
```

#### Touch Target Sizing
```
All Interactive Elements:
  - Minimum Height: 40px (touch-optimized)
  - Minimum Width: Flex-based or full width
  - Effective Touch Area: 44x44px (with padding)
  - Spacing Between: 8px minimum (12px used)

Input Fields:
  - Height: 40px
  - Padding provides 44x44px tap area
  - Easy to tap with thumb on bottom-oriented devices

Buttons:
  - Height: 40px minimum
  - Width: Flex-1 on flex containers
  - Padding provides 44x44px tap area
  - Spacing between buttons: 12px
```

#### Keyboard Accommodation
```
When Virtual Keyboard Appears:
  - iOS: Bottom of screen is covered
  - Android: Bottom of screen is covered or scrollable
  - Height: ~216px to ~291px depending on device/keyboard

Behavior:
  - App container is NOT scrollable
  - Content above keyboard is visible
  - Inputs remain accessible
  - Results visible above keyboard
  - No special handling needed (browser handles)

Input Font Size Strategy:
  - Input: font-size: 16px (prevents iOS zoom)
  - When input is focused and text is < 16px
    - iOS auto-zooms to 100% (1.0 scale)
  - Using 16px prevents unwanted zoom
  - No need for zoom-disable (user needs accessibility)
```

### Mobile Breakpoints

**Extra Small (320px - 480px):**
- Very tight space
- Padding: 16px (p-4)
- Card padding: 20px (p-5)
- All buttons visible and touchable

**Small (481px - 639px):**
- More space
- Padding: 16px (p-4)
- Card padding: 20px (p-5)
- Cards have breathing room

**Mobile Landscape (≥ 844px width in landscape):**
- Becomes tablet-sized
- May need adjusted padding/spacing
- Transitions to tablet layout at 768px width

### Mobile CSS Breakpoints

```css
/* Mobile First - all base styles are for mobile */

/* Minimum mobile (very small phones) */
@media (min-width: 320px) {
  /* Default mobile styles */
  .card { padding: 20px; }
  .title { font-size: 24px; }
}

/* Transition to tablet */
@media (min-width: 768px) {
  /* Tablet styles - see next section */
}
```

---

## Tablet Layout (768px - 1023px)

### Overview

Tablet layout with balanced spacing and improved proportions. Still touch-friendly but with more horizontal space.

### Layout Structure

```
┌───────────────────────────────────────────────────────────┐
│ Device Status Bar (system)                                │
├───────────────────────────────────────────────────────────┤
│                                                           │
│ Padding: 24px (p-6)                                      │
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │ Card (90% width or max-w-md)                     │   │
│  │ (rounded-2xl, shadow-xl)                         │   │
│  │                                                  │   │
│  │ Padding: 24px (p-6)                            │   │
│  │                                                  │   │
│  │ H1: "Calculator"                               │   │
│  │ (28px font, mb-8)                              │   │
│  │                                                  │   │
│  │ ┌────────────────────────────────────────────┐ │   │
│  │ │ Input Section                              │ │   │
│  │ │ - First Number Label + Input               │ │   │
│  │ │   (40px height, py-3 px-4)                │ │   │
│  │ │ - Second Number Label + Input              │ │   │
│  │ │   (40px height, py-3 px-4)                │ │   │
│  │ └────────────────────────────────────────────┘ │   │
│  │ mt-6 (24px space)                              │   │
│  │                                                  │   │
│  │ ┌────────────────────────────────────────────┐ │   │
│  │ │ Operation Buttons (flex, gap-3)            │ │   │
│  │ │ [➕ Add]           [➖ Subtract]           │ │   │
│  │ │ (flex-1 each, 40px height)                │ │   │
│  │ └────────────────────────────────────────────┘ │   │
│  │ mt-6 (24px space)                              │   │
│  │                                                  │   │
│  │ ┌────────────────────────────────────────────┐ │   │
│  │ │ Action Buttons (flex, gap-3)               │ │   │
│  │ │ [Calculate]      [Clear]                   │ │   │
│  │ │ (flex-1 each, 40px height)                │ │   │
│  │ └────────────────────────────────────────────┘ │   │
│  │ mt-6 (24px space)                              │   │
│  │                                                  │   │
│  │ ┌────────────────────────────────────────────┐ │   │
│  │ │ Result Display (conditional)               │ │   │
│  │ │ = 42                                       │ │   │
│  │ └────────────────────────────────────────────┘ │   │
│  │                                                  │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
│ Padding: 24px (p-6)                                      │
│                                                           │
└───────────────────────────────────────────────────────────┘
```

### Tablet Specifications

#### Screen Dimensions
- **Min Width:** 768px
- **Max Width:** 1023px
- **Aspect Ratio:** Usually 4:3 (iPad) or 16:10 (Android tablets)
- **Orientation:** Both portrait and landscape

#### Container Sizing
```
Body/App Container:
  - Width: 100vw
  - Height: 100vh
  - Padding: 24px (p-6) on each side
  - Total width available: 100% - 48px

Card Container:
  - Width: 90% (or max-w-md for consistency)
  - Max Width: 448px (max-w-md)
  - Margin: auto (centered)
  - Padding: 24px (p-6)
  - Border Radius: 16px (rounded-2xl)
  - Shadow: shadow-xl
```

#### Typography (Tablet)
```
Title ("Calculator"):
  - Font Size: 28px (text-3xl) - slightly larger than mobile
  - Line Height: 36px
  - Font Weight: 700 (bold)
  - Margin Bottom: 32px (mb-8)

Other Typography:
  - Same as mobile (scale doesn't require major changes)
  - Labels: 14px (text-sm)
  - Body: 16px (text-base)
  - Buttons: 16px (text-base)
```

#### Component Sizing (Tablet)
```
Same as mobile:
  - NumberInput: 40px height
  - OperationButton: 40px height, flex-1 width
  - ActionButton: 40px height, flex-1 width
  - Spacing: mt-6 (24px) between sections
  - Gap: gap-3 (12px) between button pairs
```

#### Layout Adjustments
```
From Mobile:
  - Padding: 16px → 24px (increased)
  - Card padding: 20px → 24px
  - Card border radius: 12px → 16px
  - Shadow: shadow-lg → shadow-xl

Content Centering:
  - Card is centered on screen
  - Max-width constraint (448px)
  - Extra white space on sides
  - Better use of larger screen real estate
```

### Tablet Breakpoints

```css
@media (min-width: 768px) {
  /* Tablet adjustments */
  .page-container {
    padding: 24px;
  }

  .card {
    padding: 24px;
    border-radius: 16px;
    box-shadow: shadow-xl;
  }

  .title {
    font-size: 28px;
  }
}
```

### Tablet Keyboard Handling
```
Virtual Keyboard:
  - Similar to mobile behavior
  - App container may scroll if keyboard is tall
  - Content above keyboard remains visible
  - Input font-size: 16px (prevents zoom)
  - Browser handles scrolling automatically

Landscape Mode:
  - May have very little vertical space
  - Content still visible (no scroll needed for form)
  - Keyboard takes up 50%+ of screen
  - App remains usable
```

---

## Desktop Layout (1024px+)

### Overview

Desktop layout with optimized proportions. Card is constrained to maximum width and centered. Enhanced spacing and typography for larger screens.

### Layout Structure

```
┌───────────────────────────────────────────────────────────────────┐
│ Browser Window (full width)                                       │
├───────────────────────────────────────────────────────────────────┤
│                                                                   │
│ Padding: 32px (p-8)                                             │
│                                                                   │
│ ┌─────────────────────────────┐                                  │
│ │ Card                        │                                  │
│ │ Width: 448px (max-w-md)    │  (centered on screen)           │
│ │ Margin: auto               │                                  │
│ │ (rounded-2xl, shadow-2xl)   │                                  │
│ │                             │                                  │
│ │ Padding: 32px (p-8)        │                                  │
│ │                             │                                  │
│ │ H1: "Calculator"           │                                  │
│ │ (32px font, mb-8)          │                                  │
│ │                             │                                  │
│ │ ┌─────────────────────────┐│                                  │
│ │ │ Input Section           ││                                  │
│ │ │ - First Number          ││                                  │
│ │ │ - Second Number         ││                                  │
│ │ └─────────────────────────┘│                                  │
│ │ mt-6 (24px)                │                                  │
│ │                             │                                  │
│ │ ┌─────────────────────────┐│                                  │
│ │ │ Operation Buttons       ││                                  │
│ │ │ [➕ Add] [➖ Subtract]  ││                                  │
│ │ └─────────────────────────┘│                                  │
│ │ mt-6 (24px)                │                                  │
│ │                             │                                  │
│ │ ┌─────────────────────────┐│                                  │
│ │ │ Action Buttons          ││                                  │
│ │ │ [Calculate] [Clear]     ││                                  │
│ │ └─────────────────────────┘│                                  │
│ │ mt-6 (24px)                │                                  │
│ │                             │                                  │
│ │ ┌─────────────────────────┐│                                  │
│ │ │ Result Display (cond.)  ││                                  │
│ │ │ = 42                    ││                                  │
│ │ └─────────────────────────┘│                                  │
│ │                             │                                  │
│ └─────────────────────────────┘                                  │
│         Empty Space (responsive)                                 │
│                                                                   │
└───────────────────────────────────────────────────────────────────┘
```

### Desktop Specifications

#### Screen Dimensions
- **Min Width:** 1024px
- **Max Width:** 1280px+
- **Aspect Ratio:** 16:9, 16:10, or other widescreen
- **Orientation:** Always landscape
- **Resolution:** 1024px to 2560px (various DPI)

#### Container Sizing
```
Body/App Container:
  - Width: 100vw (full viewport width)
  - Height: 100vh (full viewport height)
  - Display: flex (center content)
  - Align Items: center
  - Justify Content: center
  - Padding: 32px (p-8)

Card Container:
  - Width: 448px (max-w-md)
  - Max Width: 448px (hard constraint)
  - Height: auto (grows with content)
  - Margin: auto (centered)
  - Padding: 32px (p-8)
  - Border Radius: 16px (rounded-2xl)
  - Shadow: shadow-2xl
  - Position: center of viewport
```

#### Typography (Desktop)
```
Title ("Calculator"):
  - Font Size: 32px (text-3xl) - most prominent
  - Line Height: 40px
  - Font Weight: 700 (bold)
  - Margin Bottom: 32px (mb-8)
  - Tracking: normal

Labels:
  - Font Size: 14px (text-sm) - consistent with mobile
  - Font Weight: 500 (medium)

Body/Inputs:
  - Font Size: 16px (text-base) - consistent
  - No zoom compensation needed on desktop

Buttons:
  - Font Size: 16px (text-base)
  - Font Weight: 600 (semibold)
```

#### Component Sizing (Desktop)
```
All Components Same Size as Tablet/Mobile:
  - NumberInput: 40px height (responsive)
  - OperationButton: 40px height, flex-1 width
  - ActionButton: 40px height, flex-1 width
  - Spacing between sections: 24px (mt-6)
  - Gap between button pairs: 12px (gap-3)

Larger Cards & Interactions:
  - Touch targets remain 40x40px (no larger needed)
  - Pointer-friendly (no need to increase size)
  - Cursor changes indicate interactivity
```

#### Layout Adjustments
```
From Tablet:
  - Padding: 24px → 32px (p-8)
  - Card padding: 24px → 32px
  - Title font: 28px → 32px
  - Shadow: shadow-xl → shadow-2xl

Centering Strategy:
  - Flex container centers card on screen
  - Card max-width: 448px (max-w-md)
  - Extra white space on left/right
  - Extra white space on top/bottom (flex center)
  - Card always visible, never cramped
```

### Wide Monitor Layout (1280px+)

```
Same as 1024px desktop:
  - Card width: 448px (max-w-md)
  - Margin: auto (extra space on sides)
  - Center positioning: flex center
  - No change to card appearance
  - Extra white space on edges
```

### Desktop Breakpoints

```css
@media (min-width: 1024px) {
  /* Desktop adjustments */
  .page-container {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 32px;
    min-height: 100vh;
  }

  .card {
    width: 448px;
    max-width: 448px;
    padding: 32px;
    border-radius: 16px;
    box-shadow: shadow-2xl;
  }

  .title {
    font-size: 32px;
  }
}

@media (min-width: 1280px) {
  /* Wide monitors - no change, use same as 1024px */
}
```

### Desktop Interactions
```
Mouse/Trackpad:
  - Cursor changes to pointer on hover
  - Button colors darken on hover
  - Smooth transitions (200ms)
  - Click activates action
  - No touch considerations needed

Keyboard:
  - Tab navigation works normally
  - Focus indicators visible
  - Enter/Space activates buttons
  - Escape not needed (no modals)

Focus Management:
  - No special handling needed
  - Browser focus is sufficient
  - Focus indicators visible
```

---

## Responsive Behavior

### Breakpoints & Transitions

The application uses a mobile-first, responsive approach with three main breakpoints:

```
Mobile     Tablet      Desktop     Wide
┌──────┬─────────────┬───────────┬──────────┐
│320px │ 768px (md:) │ 1024px    │ 1280px+  │
│      │             │ (lg:)     │ (xl:)    │
└──────┴─────────────┴───────────┴──────────┘
```

### Tailwind Breakpoint Classes

```css
/* Mobile first - no prefix for mobile */
.card { padding: 20px; }

/* Tablet */
@media (min-width: 768px) {
  .card { padding: 24px; }
}

/* Desktop */
@media (min-width: 1024px) {
  .card { padding: 32px; }
}

/* Tailwind class equivalents */
p-5              /* mobile: 20px */
md:p-6           /* tablet: 24px */
lg:p-8           /* desktop: 32px */
```

### Flexible Components

#### Inputs (Responsive)
```
All Breakpoints:
  - Height: 40px (consistent)
  - Font Size: 16px (prevents iOS zoom)
  - Padding: 12px vertical, 16px horizontal
  - Width: 100% (w-full)

Mobile:
  - Margin bottom between inputs: 16px (mt-4)

Tablet/Desktop:
  - Same spacing (16px)
```

#### Buttons (Responsive)
```
All Breakpoints:
  - Height: 40px (consistent)
  - Font Size: 16px (consistent)
  - Font Weight: 600 (consistent)
  - Display: flex (container)
  - Gap: 12px (gap-3)

Operation Buttons:
  - Flex: 1 each (split width equally)
  - Mobile: ~(100% - 12px) / 2
  - Desktop: ~208px each (448px / 2 - 6px gap)

Action Buttons:
  - Same flex behavior as operation buttons
```

#### Card (Responsive)
```
Mobile:
  - Width: 100% - 32px (full width minus padding)
  - Max Width: none
  - Padding: 20px (p-5)
  - Border Radius: 12px (rounded-xl)
  - Shadow: shadow-lg

Tablet:
  - Width: 90% or auto
  - Max Width: 448px (max-w-md)
  - Padding: 24px (p-6)
  - Border Radius: 16px (rounded-2xl)
  - Shadow: shadow-xl

Desktop:
  - Width: 448px (hard constraint)
  - Max Width: 448px
  - Padding: 32px (p-8)
  - Border Radius: 16px (rounded-2xl)
  - Shadow: shadow-2xl
  - Margin: auto (centered on screen)
```

### Transition Points

**Mobile → Tablet (768px)**
```
Changes:
  - Container padding: 16px → 24px
  - Card padding: 20px → 24px
  - Card border radius: 12px → 16px
  - Shadow level: lg → xl
  - Title font: 24px → 28px

Timing: Automatic at breakpoint
No animation: CSS handles instantly
```

**Tablet → Desktop (1024px)**
```
Changes:
  - Container: padding-based → flex-centered
  - Container padding: 24px → 32px
  - Card padding: 24px → 32px
  - Card width: flexible → fixed 448px
  - Card position: full width → centered
  - Shadow level: xl → 2xl
  - Title font: 28px → 32px

Timing: Automatic at breakpoint
No animation: CSS handles instantly
```

### Safe Responsive Patterns

**Pattern 1: Flexible Padding**
```jsx
/* Container padding adapts to screen size */
<div className="p-4 md:p-6 lg:p-8">
  {/* Content scales with padding */}
</div>
```

**Pattern 2: Constrained Max Width**
```jsx
/* Content width bounded but responsive */
<div className="w-full md:max-w-md lg:w-md mx-auto">
  {/* On desktop: fixed width, centered */}
  {/* On mobile: full width minus padding */}
</div>
```

**Pattern 3: Flex Growth**
```jsx
/* Buttons grow equally to fill space */
<div className="flex gap-3">
  <button className="flex-1">Button 1</button>
  <button className="flex-1">Button 2</button>
</div>
```

---

## Safe Areas & Viewports

### Viewport Meta Tag

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```

**Settings:**
- `width=device-width` - Use device width
- `initial-scale=1.0` - Start at 100% zoom (no zoom)
- `viewport-fit=cover` - Extend into notch/safe area
- NOT included: `user-scalable=no` (accessibility issue)

### Safe Area Insets (Notches & Rounded Corners)

**iOS Notches (iPhone X and later):**
```
Top Notch:
  - Affects: Status bar area
  - Solution: Let viewport-fit=cover handle it
  - No special CSS needed for calculator (no top content)

Bottom Safe Area (home indicator):
  - Affects: Some iPhone models
  - Solution: padding-bottom or margin-bottom on scroll area
  - Calculator: Not applicable (no bottom interactions)
```

**Implementation:**
```css
@supports (padding: max(0px)) {
  .app-container {
    /* Only add if content extends to edges */
    padding-bottom: max(16px, env(safe-area-inset-bottom));
  }
}
```

**Calculator Application:**
- No special safe area handling needed
- Content is centered and not at edges
- viewport-fit=cover is sufficient

### Viewport Height Scenarios

**Mobile Portrait:**
- Typical viewport height: 568px to 812px (minus status bar/keyboard)
- Calculate input + operation buttons + action buttons = ~180px
- Plenty of room for result display

**Mobile Landscape:**
- Typical viewport height: 320px to 450px (minus status bar)
- Virtual keyboard may cover 60%+ of screen
- Content still accessible (inputs at top)

**Tablet Portrait:**
- Typical viewport height: 1024px (iPad)
- Plenty of space for all content
- Significant white space around card

**Tablet/Desktop Landscape:**
- Typical viewport height: 600px to 1080px
- Virtual keyboard rarely appears (desktop)
- Plenty of space for all content

### Orientation Handling

```css
/* Portrait-specific styles (if needed) */
@media (orientation: portrait) {
  /* Mobile portrait adjustments */
}

/* Landscape-specific styles (if needed) */
@media (orientation: landscape) {
  /* Mobile landscape adjustments */
  /* May need to reduce padding or adjust spacing */
}
```

**For Calculator:**
- No special orientation handling needed
- Responsive breakpoints handle both
- App works well in any orientation

---

## Layout Specifications

### Complete Responsive Layout Checklist

#### Mobile (320px - 767px) ✓
- [ ] Minimum width: 320px
- [ ] Padding: 16px on all sides (p-4)
- [ ] Card padding: 20px (p-5)
- [ ] Card border radius: 12px (rounded-xl)
- [ ] Touch targets: 40px+ height
- [ ] Font size: 16px on inputs (prevents iOS zoom)
- [ ] No horizontal overflow
- [ ] Inputs full width with proper spacing
- [ ] Buttons flex-1 width (equal split)
- [ ] Result display centered and readable

#### Tablet (768px - 1023px) ✓
- [ ] Padding: 24px on all sides (p-6)
- [ ] Card padding: 24px (p-6)
- [ ] Card border radius: 16px (rounded-2xl)
- [ ] Card max-width: 448px (max-w-md)
- [ ] Card centered on screen
- [ ] Touch targets: 40px+ height
- [ ] Improved spacing throughout
- [ ] All content clearly visible

#### Desktop (1024px+) ✓
- [ ] Padding: 32px on all sides (p-8)
- [ ] Card padding: 32px (p-8)
- [ ] Card width: 448px (max-w-md, fixed)
- [ ] Card centered with flex
- [ ] Card shadow: shadow-2xl (most prominent)
- [ ] White space on sides (responsive)
- [ ] All content clearly visible
- [ ] Pointer interactions (hover states)

#### All Breakpoints ✓
- [ ] No horizontal scrolling
- [ ] No content cutoff
- [ ] All interactive elements accessible
- [ ] Proper color contrast maintained
- [ ] Keyboard navigation works
- [ ] Focus indicators visible
- [ ] Error messages fully visible
- [ ] Results fully visible
- [ ] No overlapping elements

### Implementation Summary

**Key Points:**
1. Mobile-first approach (base styles for mobile)
2. Breakpoints at 768px (tablet) and 1024px (desktop)
3. Constrained max-width (448px) for optimal readability
4. Consistent touch target sizing (40px minimum)
5. Responsive padding (16px → 24px → 32px)
6. Flex-based layouts for responsive button widths
7. No horizontal scrolling at any breakpoint
8. Safe area considerations for notched devices

**Tailwind Classes Used:**
- `p-4`, `md:p-6`, `lg:p-8` (responsive padding)
- `w-full` (full width)
- `max-w-md` (max width constraint)
- `mx-auto` (horizontal centering)
- `flex`, `gap-3` (button layout)
- `flex-1` (equal flex growth)
- `rounded-xl`, `rounded-2xl` (border radius)
- `shadow-lg`, `shadow-xl`, `shadow-2xl` (elevation)
- `md:`, `lg:` prefixes (responsive variants)

---

## Summary

The calculator application uses a clean, responsive layout strategy:

1. **Mobile-First:** Base design optimized for phones (320px+)
2. **Progressive Enhancement:** Better experience on larger screens
3. **Constrained Layout:** Maximum width (448px) for optimal reading
4. **Flexible Components:** Elements adapt to available space
5. **Consistent Interactions:** Same interaction patterns across all sizes
6. **Safe & Accessible:** Works with notches, keyboards, and all devices

The layout adapts smoothly across all device sizes while maintaining usability and visual consistency.

---

**Version History:**
| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-17 | Initial page layout specifications |

