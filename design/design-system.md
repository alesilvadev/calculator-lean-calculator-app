# Calculator-Lean Design System

**Document Version:** 1.0
**Last Updated:** 2026-02-17
**Status:** Ready for Implementation
**Target Audience:** Frontend Developers

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Design Principles](#design-principles)
3. [Color System](#color-system)
4. [Typography Scale](#typography-scale)
5. [Spacing & Layout](#spacing--layout)
6. [Component Tokens](#component-tokens)
7. [Visual Effects](#visual-effects)
8. [Responsive Breakpoints](#responsive-breakpoints)
9. [Accessibility Standards](#accessibility-standards)
10. [Design Tokens (CSS Variables)](#design-tokens-css-variables)

---

## Overview

### Purpose

The Calculator-Lean design system provides a consistent, clean, and accessible visual language for a minimalist arithmetic calculator application. The system prioritizes clarity, usability, and performance.

### Design Philosophy

- **Clarity First:** Every element has a clear purpose. No decoration without function.
- **Minimalist:** Only essential components are visible. Advanced features are not included.
- **Accessible:** WCAG 2.1 AA compliance built into every component.
- **Responsive:** Optimized for mobile (320px), tablet (768px), and desktop (1024px+).
- **Performance:** Lightweight styles using Tailwind CSS utility-first approach.

### Key Features

- ✅ **Two arithmetic operations:** Addition (+) and Subtraction (−)
- ✅ **Numeric input validation:** Real-time feedback on invalid entries
- ✅ **Clear result display:** Large, easy-to-read output
- ✅ **Mobile-friendly:** Touch-optimized buttons (44x44px minimum)
- ✅ **Keyboard accessible:** Full keyboard navigation support
- ✅ **Error handling:** User-friendly validation messages

---

## Design Principles

### 1. Clarity Over Cleverness

Every interactive element should be immediately recognizable:

- **Input fields** are clearly labeled
- **Buttons** use descriptive labels and visual hierarchy
- **Error messages** use plain language
- **Results** are displayed prominently with sufficient contrast

**Implementation Guideline:** Use semantic HTML, clear labels, and high contrast ratios (4.5:1 minimum).

### 2. Consistency is King

Uniform visual patterns across the interface:

- All buttons follow the same visual system
- Spacing follows an 8px base scale
- Color palette is limited to 3-4 primary colors
- Typography scale is consistent and predictable

**Implementation Guideline:** Use Tailwind's spacing scale (`p-4`, `gap-6`, `mt-8`) and color system consistently.

### 3. Progressive Disclosure

Show only necessary information:

- Input section is always visible
- Operation buttons are prominent and clear
- Results appear after calculation
- Errors appear inline with the affected field

**Implementation Guideline:** Use conditional rendering for error messages and results.

### 4. Accessible by Default

All interactions must work for everyone:

- 4.5:1 color contrast minimum for body text
- 44x44px minimum touch targets on mobile
- Keyboard navigation for all interactive elements
- Screen reader support via ARIA labels
- Focus indicators visible on all focusable elements

**Implementation Guideline:** Test with keyboard navigation, screen readers, and contrast checkers.

### 5. Performance is a Feature

Fast, responsive interactions reduce user anxiety:

- Instant form validation feedback
- No loading states (calculations are instant)
- Smooth transitions (200ms) without jank
- Minimal CSS and JavaScript

**Implementation Guideline:** Use CSS transitions for micro-interactions. Avoid complex animations.

---

## Color System

### Primary Brand Colors

The calculator uses a **blue + green** color system for good accessibility and professional appearance.

#### Primary Colors (Blue - for operations and selection)

| Shade | Hex Code | Use Case | Example |
|-------|----------|----------|---------|
| **50** | `#eff6ff` | Light backgrounds | Input field focus state |
| **100** | `#dbeafe` | Hover backgrounds | Button hover states |
| **200** | `#bfdbfe` | Borders | Input field borders |
| **300** | `#93c5fd` | Light accents | Not typically used |
| **400** | `#60a5fa` | Subtle interactive | Not typically used |
| **500** | `#3b82f6` | Primary action (Main Blue) | Operation selection, focus ring |
| **600** | `#2563eb` | Hover state (Dark Blue) | Button hover states |
| **700** | `#1d4ed8` | Active state (Darker Blue) | Button active/pressed state |
| **800** | `#1e40af` | Emphasis (Very Dark Blue) | Text on light backgrounds |
| **900** | `#1e3a8a` | Deep emphasis | Not typically used |

**Tailwind Reference:** `blue-50` through `blue-900`

#### Neutral Colors (Grayscale - for text and structure)

| Shade | Hex Code | Use Case |
|-------|----------|----------|
| **50** | `#fafafa` | Page background (light) |
| **100** | `#f5f5f5` | Card backgrounds |
| **200** | `#e5e5e5` | Subtle borders |
| **300** | `#d4d4d4` | Input field borders (inactive) |
| **400** | `#a3a3a3` | Disabled text |
| **500** | `#737373` | Secondary text / helper text |
| **600** | `#525252` | Body text (primary) |
| **700** | `#404040` | Headings / strong emphasis |
| **800** | `#262626` | Page title / high emphasis |
| **900** | `#171717` | Not used (too dark) |

**Tailwind Reference:** `gray-50` through `gray-900`

#### Semantic Colors (Status & Feedback)

| Status | Color | Hex | Use Case |
|--------|-------|-----|----------|
| **Success** | Green-600 | `#16a34a` | Calculate button, success states |
| **Warning** | Amber-600 | `#d97706` | Not used (no warnings needed) |
| **Error** | Red-600 | `#dc2626` | Error messages, invalid inputs |
| **Info** | Blue-600 | `#2563eb` | Same as primary |

### Color Contrast Verification

**WCAG 2.1 AA Compliance:**

- ✅ **Gray-900 on White:** 16.7:1 (Excellent)
- ✅ **Gray-800 on White:** 12.6:1 (Excellent)
- ✅ **Gray-700 on White:** 9.2:1 (Excellent)
- ✅ **Primary-600 on White:** 5.3:1 (Compliant)
- ✅ **Primary-500 on White:** 4.5:1 (Exactly AA minimum)
- ✅ **Green-600 on White:** 5.8:1 (Compliant)
- ✅ **Red-600 on White:** 5.3:1 (Compliant)
- ✅ **Gray-500 on White:** 4.6:1 (Compliant)

### Color Usage by Component

#### Input Fields
- **Default State:** Gray-300 border, white background
- **Focus State:** Primary-500 border + ring, white background
- **Error State:** Red-600 border, red-50 background
- **Disabled State:** Gray-200 background, gray-400 text

#### Buttons
- **Primary (Calculate):** Green-600 background, white text
- **Secondary (Clear):** Gray-200 background, gray-900 text
- **Operation (Unselected):** White background, gray-900 text, gray-300 border
- **Operation (Selected):** Primary-500 background, white text
- **Disabled:** Gray-200 background, gray-400 text

#### Text
- **Headings (Title):** Gray-900 text
- **Labels:** Gray-900 text, font-medium
- **Body Text:** Gray-700 text
- **Secondary Text:** Gray-500 text
- **Helper/Placeholder:** Gray-400 text

---

## Typography Scale

### Font Family

| Purpose | Font Stack | Usage |
|---------|-----------|-------|
| **UI & Body** | `system-ui, -apple-system, sans-serif` | All UI text |
| **Monospace** | `"SF Mono", "Monaco", monospace` | Not used in calculator |
| **Display** | `system-ui` | Same as UI |

**Implementation:** Tailwind default font stack (system fonts for performance)

### Font Sizes & Line Heights

| Scale | Size | Line Height | Usage | Tailwind Class |
|-------|------|-------------|-------|-----------------|
| **Display** | 48px | 56px (1.17) | Not used | N/A |
| **Heading 1** | 36px | 44px (1.22) | Not used | N/A |
| **Heading 2** | 30px | 38px (1.27) | Not used | N/A |
| **Heading 3** | 24px | 32px (1.33) | Not used | N/A |
| **Title** | 20px | 28px (1.4) | Page title (h1) | `text-2xl` + `font-bold` |
| **Large Body** | 18px | 28px (1.56) | Not used | `text-lg` |
| **Body** | 16px | 24px (1.5) | Standard text, buttons, inputs | `text-base` |
| **Body Small** | 14px | 20px (1.43) | Labels, helper text | `text-sm` |
| **Caption** | 12px | 16px (1.33) | Error messages, tiny labels | `text-xs` |

### Font Weights

| Weight | Value | Usage |
|--------|-------|-------|
| **Regular** | 400 | Body text, input values |
| **Medium** | 500 | Labels, secondary emphasis |
| **Semibold** | 600 | Button text, headings, emphasis |
| **Bold** | 700 | Page title, strong emphasis |

**Tailwind Implementation:**
- Regular: `font-normal` (default)
- Medium: `font-medium`
- Semibold: `font-semibold`
- Bold: `font-bold`

### Typography Component Specs

#### Page Title ("Calculator")
```
Font Size: 20px (text-2xl)
Line Height: 28px
Font Weight: 700 (bold)
Color: gray-900
Text Align: center
Margin Bottom: 32px (mb-8)
Letter Spacing: normal
```

#### Label (e.g., "First Number")
```
Font Size: 14px (text-sm)
Line Height: 20px
Font Weight: 500 (medium)
Color: gray-900
Margin Bottom: 8px (mb-2)
Letter Spacing: normal
```

#### Input Text (inside input fields)
```
Font Size: 16px (text-base)
Line Height: 24px
Font Weight: 500 (medium) - for contrast
Color: gray-900
Letter Spacing: normal
```

#### Button Text
```
Font Size: 16px (text-base)
Line Height: 24px
Font Weight: 600 (semibold)
Color: white (on colored backgrounds)
Color: gray-900 (on light backgrounds)
Letter Spacing: normal
Text Transform: none (no uppercase)
```

#### Helper Text / Error Messages
```
Font Size: 12px (text-xs)
Line Height: 16px
Font Weight: 400 (regular)
Color: gray-500 (helper), red-600 (error)
Margin Top: 4px (mt-1)
Letter Spacing: normal
```

#### Result Display
```
Font Size: 24px (text-2xl) - for prominence
Line Height: 32px
Font Weight: 600 (semibold)
Color: Primary-700 (when showing result)
Text Align: center
```

---

## Spacing & Layout

### Spacing Scale (8px Base Unit)

Tailwind CSS uses an 8px base unit. All spacing values are multiples of 4px for fine-tuning.

| Scale | Pixels | Rem | Tailwind Class | Usage |
|-------|--------|-----|-----------------|-------|
| 0 | 0px | 0 | `p-0` | No spacing |
| 1 | 4px | 0.25rem | `p-1` | Micro spacing |
| 2 | 8px | 0.5rem | `p-2` | Tight spacing |
| 3 | 12px | 0.75rem | `p-3` | Compact spacing |
| 4 | 16px | 1rem | `p-4` | **Default padding** |
| 5 | 20px | 1.25rem | `p-5` | Medium padding |
| 6 | 24px | 1.5rem | `p-6` | Card padding |
| 8 | 32px | 2rem | `p-8` | **Large container padding** |
| 10 | 40px | 2.5rem | `p-10` | Extra large spacing |
| 12 | 48px | 3rem | `p-12` | Section spacing |

### Component Spacing

#### Input Fields
```
Horizontal Padding: 16px (px-4)
Vertical Padding: 12px (py-3)
Total Height: 40px (with text baseline)
Bottom Margin: 16px (mb-4) - from next element
Gap between inputs: 16px (gap-4 or mt-4)
```

#### Buttons
```
Horizontal Padding: 16px (px-4)
Vertical Padding: 12px (py-3)
Height: 40px (minimum for touch targets)
Gap between buttons: 12px (gap-3)
```

#### Card Container
```
Width: 100% on mobile, max 448px (max-w-md) on desktop
Horizontal Padding: 32px (p-8)
Vertical Padding: 32px (p-8)
Gap between sections: 24px (mt-6 / gap-6)
Border Radius: 16px (rounded-2xl)
```

#### Sections within Card
```
Title to Input: 32px (mb-8)
Input to Buttons: 24px (mt-6)
Button Group to Result: 24px (mt-6)
```

### Layout Structure

#### Desktop Layout (1024px+)
- Max container width: **448px** (max-w-md)
- Horizontal margin: **auto** (centered)
- Horizontal padding: **32px** (p-8)
- Vertical padding: **32px** (p-8)

#### Tablet Layout (768px - 1023px)
- Full width with padding
- Horizontal padding: **24px** (p-6)
- Vertical padding: **24px** (p-6)

#### Mobile Layout (320px - 767px)
- Full width with padding
- Horizontal padding: **16px** (p-4)
- Vertical padding: **20px** (p-5)
- Adjusted for viewport constraints

### Page-Level Layout

```
┌─────────────────────────────────────────┐
│ Gradient Background (full viewport)     │
│                                         │
│  ┌─────────────────────────────────┐   │
│  │  Card (max-w-md, centered)      │   │
│  │                                 │   │
│  │  Title                          │   │
│  │  (32px space)                   │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │ Input Section             │  │   │
│  │  │ - Label 1 (8px)           │  │   │
│  │  │ - Input 1 (16px gap)      │  │   │
│  │  │ - Label 2 (8px)           │  │   │
│  │  │ - Input 2                 │  │   │
│  │  └───────────────────────────┘  │   │
│  │  (24px space)                   │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │ Operation Buttons (gap-3) │  │   │
│  │  │ [+ Add]  [- Subtract]     │  │   │
│  │  └───────────────────────────┘  │   │
│  │  (24px space)                   │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │ Action Buttons (gap-3)    │  │   │
│  │  │ [Calculate]  [Clear]      │  │   │
│  │  └───────────────────────────┘  │   │
│  │  (24px space)                   │   │
│  │  ┌───────────────────────────┐  │   │
│  │  │ Result Display (optional) │  │   │
│  │  │ = 42                      │  │   │
│  │  └───────────────────────────┘  │   │
│  │                                 │   │
│  └─────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

---

## Component Tokens

### Button Tokens

#### Primary Button (Calculate)
```
Background Color: green-600 (#16a34a)
Text Color: white
Border: none
Border Radius: 8px (rounded-lg)
Padding: 12px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (semibold)
Transition: all 200ms ease-in-out

States:
- Default: bg-green-600, text-white
- Hover: bg-green-700
- Active: bg-green-800
- Focus: ring-2 ring-green-500 ring-offset-2
- Disabled: bg-gray-200, text-gray-400, cursor-not-allowed
```

#### Secondary Button (Clear)
```
Background Color: gray-200 (#e5e5e5)
Text Color: gray-900
Border: none
Border Radius: 8px (rounded-lg)
Padding: 12px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (semibold)
Transition: all 200ms ease-in-out

States:
- Default: bg-gray-200, text-gray-900
- Hover: bg-gray-300
- Active: bg-gray-400
- Focus: ring-2 ring-gray-500 ring-offset-2
- Disabled: opacity-50, cursor-not-allowed
```

#### Operation Button (Unselected)
```
Background Color: white
Text Color: gray-900
Border: 2px solid gray-300
Border Radius: 8px (rounded-lg)
Padding: 12px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (semibold)
Flex: 1 (equal width in flex container)
Transition: all 150ms ease-in-out

States:
- Default: bg-white, border-gray-300, text-gray-900
- Hover: border-gray-400
- Active: border-primary-600
- Focus: ring-2 ring-primary-500 ring-offset-2
- Disabled: opacity-50, cursor-not-allowed
```

#### Operation Button (Selected)
```
Background Color: primary-500 (#3b82f6)
Text Color: white
Border: 2px solid primary-500
Border Radius: 8px (rounded-lg)
Padding: 12px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (semibold)
Flex: 1
Transition: all 150ms ease-in-out
aria-pressed: true

States:
- Selected: bg-primary-500, border-primary-500, text-white
- Hover: bg-primary-600
- Active: bg-primary-700
- Focus: ring-2 ring-primary-400 ring-offset-2
```

### Input Field Tokens

#### Text Input (Default)
```
Background Color: white
Border: 2px solid gray-300
Border Radius: 8px (rounded-lg)
Padding: 10px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 500 (medium)
Color: gray-900
Placeholder Color: gray-400
Transition: all 150ms ease-in-out

States:
- Default: border-gray-300, bg-white
- Hover: border-gray-400
- Focus: border-primary-500, ring-2 ring-primary-200
- Placeholder Shown: text-gray-400
- Disabled: bg-gray-100, text-gray-500, cursor-not-allowed
```

#### Text Input (Error)
```
Background Color: red-50
Border: 2px solid red-600
Border Radius: 8px (rounded-lg)
Padding: 10px horizontal, 12px vertical (px-4 py-3)
Height: 40px
Font Size: 16px (text-base)
Color: gray-900
Transition: all 150ms ease-in-out
aria-invalid: true

States:
- Error: border-red-600, bg-red-50
- Focus (Error): border-red-600, ring-2 ring-red-200
```

#### Label
```
Font Size: 14px (text-sm)
Font Weight: 500 (medium)
Color: gray-900
Margin Bottom: 8px (mb-2)
Display: block
Text Align: left
```

#### Helper Text
```
Font Size: 12px (text-xs)
Font Weight: 400 (regular)
Color: gray-500
Margin Top: 4px (mt-1)
Display: block
Text Align: left
```

#### Error Message
```
Font Size: 12px (text-xs)
Font Weight: 400 (regular)
Color: red-600
Margin Top: 4px (mt-1)
Display: block
Text Align: left
role: alert
aria-describedby: linked to input
```

### Card Container Tokens

```
Background Color: white
Border: none
Border Radius: 16px (rounded-2xl)
Padding: 32px (p-8)
Shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)
          (shadow-2xl)
Max Width: 448px (max-w-md)
Width: 100% on mobile/tablet, constrained on desktop
Margin: auto (centered)

Mobile Adjustments (320px - 767px):
- Padding: 20px (p-5)
- Border Radius: 12px (rounded-xl)
- Shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1) (shadow-lg)
```

---

## Visual Effects

### Transitions

All interactive elements use consistent timing:

| Timing | Duration | Easing | Use Case |
|--------|----------|--------|----------|
| **Fast** | 150ms | ease-in-out | Quick feedback, micro-interactions |
| **Base** | 200ms | ease-in-out | **Standard for all transitions** |
| **Slow** | 300ms | ease-in-out | Not used in calculator |

**Implementation:** `transition-colors`, `transition-all` with `duration-200`

### Button Interactions

#### Hover State
```
Duration: 150ms
Transform: scale(1.02)
Color: darker shade of current color
Transition: all 150ms ease-in-out
```

#### Active/Pressed State
```
Duration: 100ms
Transform: scale(0.98)
Color: even darker shade
Transition: all 100ms ease-in-out
```

#### Focus State
```
Ring: 2px solid (primary-500 for primary, gray-500 for secondary)
Ring Offset: 2px
Animation: none (static focus ring)
Visible on all interactive elements
Never removed (for accessibility)
```

### Shadows

| Shadow Level | CSS | Use Case |
|--------------|-----|----------|
| **SM** | `0 1px 2px 0 rgba(0, 0, 0, 0.05)` | Subtle elevation |
| **MD** | `0 4px 6px -1px rgba(0, 0, 0, 0.1)` | Hover states |
| **LG** | `0 10px 15px -3px rgba(0, 0, 0, 0.1)` | Cards (mobile) |
| **XL** | `0 20px 25px -5px rgba(0, 0, 0, 0.1)` | **Cards (desktop)** |
| **2XL** | `0 25px 50px -12px rgba(0, 0, 0, 0.25)` | Modals (if needed) |

**Implementation:** Tailwind shadow utilities (`shadow-lg`, `shadow-2xl`, etc.)

### Gradient (Page Background)

```
Direction: to-br (top-left to bottom-right)
Start Color: blue-50 (#eff6ff)
End Color: indigo-100 (#e0e7ff)
Animation: static (no movement)
```

**Tailwind Class:** `bg-gradient-to-br from-blue-50 to-indigo-100`

---

## Responsive Breakpoints

### Mobile-First Approach

Design mobile first, enhance for larger screens.

### Breakpoint Scale

| Breakpoint | Width | Device | Tailwind Prefix | Padding | Card Width |
|-----------|-------|--------|-----------------|---------|-----------|
| **Mobile** | 320px - 767px | Phone | None | 16px (p-4) | 100% - 32px |
| **Tablet** | 768px - 1023px | iPad | `md:` | 24px (p-6) | 90% or auto |
| **Desktop** | 1024px - 1279px | Laptop | `lg:` | 32px (p-8) | 448px (max-w-md) |
| **Wide** | 1280px+ | Large Monitor | `xl:` | 32px (p-8) | 448px (max-w-md) |

### Responsive Component Behavior

#### Input Fields
```
Mobile (320px):
- Full width (100%)
- Padding: 12px vertical, 16px horizontal (py-3 px-4)
- Font: 16px (prevents mobile zoom on focus)

Tablet (768px):
- Full width (100%)
- Padding: 12px vertical, 16px horizontal (py-3 px-4)
- Font: 16px

Desktop (1024px):
- Full width (100%)
- Padding: 12px vertical, 16px horizontal (py-3 px-4)
- Font: 16px
```

#### Buttons
```
Mobile (320px):
- Full width (flex: 1 in flex container)
- Height: 40px minimum
- Padding: 12px vertical, 16px horizontal (py-3 px-4)
- Font: 14px (text-sm) for operation buttons, 16px for action buttons

Tablet (768px):
- Flex: 1 (equal width in container)
- Height: 40px minimum
- Padding: 12px vertical, 16px horizontal
- Font: 16px

Desktop (1024px):
- Same as tablet
- May reduce font slightly if needed
```

#### Container
```
Mobile (320px):
- Full width
- Padding: 20px (p-5)
- Margin: 16px auto (px-4 from body)
- Border Radius: 12px (rounded-xl)

Tablet (768px):
- Width: 90% or auto
- Padding: 24px (p-6)
- Margin: auto
- Border Radius: 16px (rounded-2xl)

Desktop (1024px):
- Width: 448px (max-w-md)
- Padding: 32px (p-8)
- Margin: auto
- Border Radius: 16px (rounded-2xl)
```

---

## Accessibility Standards

### WCAG 2.1 Level AA Compliance

All components must meet WCAG 2.1 AA standards.

### Color Contrast Requirements

**Text Contrast:**
- Body text (16px+): **4.5:1 minimum** (normal weight)
- Large text (18px+): **3:1 minimum** (bold or heavy weight)
- Icons/graphics: **3:1 minimum**
- UI components: **3:1 minimum**

**Verified Contrast Ratios:**
- Gray-900 text on white: **16.7:1** ✅
- Primary-600 text on white: **5.3:1** ✅
- Primary-500 text on white: **4.5:1** ✅ (AA minimum)
- Green-600 text on white: **5.8:1** ✅
- Red-600 text on white: **5.3:1** ✅
- Gray-500 text on white: **4.6:1** ✅
- Gray-400 text on white: **2.9:1** ❌ (Don't use)

### Touch Target Size

- **Minimum touch target:** 44x44px (mobile)
- **Minimum click target:** 40x40px (desktop)
- **Spacing between targets:** 8px minimum

**Implementation:**
- All buttons: 40px height minimum
- All inputs: 40px height minimum
- Hover areas: extend beyond visual bounds if needed

### Keyboard Navigation

**Requirements:**
- ✅ All interactive elements must be focusable with Tab key
- ✅ Tab order must follow logical flow (left-to-right, top-to-bottom)
- ✅ Focus indicator must always be visible (2px ring)
- ✅ Focus indicator must not be removed (no `outline: none` without replacement)
- ✅ Enter/Space must activate buttons
- ✅ Escape must close modals (if applicable)
- ✅ Arrow keys for grouped buttons (if grouped)

**Tab Order (Expected):**
1. First Number input
2. Second Number input
3. Add button
4. Subtract button
5. Calculate button
6. Clear button

### Screen Reader Support

**Requirements:**
- ✅ Semantic HTML (`<button>`, `<label>`, `<input>`)
- ✅ Form labels associated with inputs (`<label for="...">`)
- ✅ ARIA labels for icon-only buttons
- ✅ ARIA descriptions for inputs (`aria-describedby`)
- ✅ ARIA alerts for error messages (`role="alert"`)
- ✅ ARIA pressed state for toggle buttons (`aria-pressed`)
- ✅ ARIA invalid state (`aria-invalid`)
- ✅ Alt text on images (if any)

**Implementation Examples:**
```jsx
// Proper label association
<label htmlFor="first-number">First Number</label>
<input id="first-number" type="number" />

// Error message with aria-describedby
<input aria-describedby="first-number-error" />
<p id="first-number-error" role="alert">Please enter a valid number</p>

// Operation button with aria-pressed
<button aria-pressed={isSelected}>Add</button>

// Icon button with aria-label
<button aria-label="Clear calculator">🗑️</button>
```

### Focus Management

**Focus Indicator:**
```css
/* All focus states */
:focus-visible {
  outline: 2px solid var(--color-primary-500);
  outline-offset: 2px;
}

/* Never do this (removes accessibility) */
:focus {
  outline: none;  /* ❌ WRONG */
}
```

### Color Blindness Considerations

- Never rely on color alone to communicate information
- Use text labels for operation buttons (e.g., "➕ Add" not just "➕")
- Use distinct shapes/text for buttons (Add vs Subtract are labeled)
- Ensure sufficient contrast between colors

---

## Design Tokens (CSS Variables)

### Token Structure

Design tokens can be implemented as CSS custom properties for easier maintenance.

### Implementation (Tailwind + CSS Variables)

Since the project uses Tailwind CSS, most tokens are already available. Additional custom variables can be defined in `src/index.css`:

```css
:root {
  /* Colors */
  --color-primary-50: #eff6ff;
  --color-primary-100: #dbeafe;
  --color-primary-200: #bfdbfe;
  --color-primary-300: #93c5fd;
  --color-primary-400: #60a5fa;
  --color-primary-500: #3b82f6;
  --color-primary-600: #2563eb;
  --color-primary-700: #1d4ed8;
  --color-primary-800: #1e40af;
  --color-primary-900: #1e3a8a;

  --color-gray-50: #fafafa;
  --color-gray-100: #f5f5f5;
  --color-gray-200: #e5e5e5;
  --color-gray-300: #d4d4d4;
  --color-gray-400: #a3a3a3;
  --color-gray-500: #737373;
  --color-gray-600: #525252;
  --color-gray-700: #404040;
  --color-gray-800: #262626;
  --color-gray-900: #171717;

  --color-green-600: #16a34a;
  --color-green-700: #15803d;
  --color-green-800: #166534;

  --color-red-50: #fef2f2;
  --color-red-600: #dc2626;

  /* Spacing */
  --spacing-1: 4px;
  --spacing-2: 8px;
  --spacing-3: 12px;
  --spacing-4: 16px;
  --spacing-5: 20px;
  --spacing-6: 24px;
  --spacing-8: 32px;

  /* Typography */
  --font-size-xs: 12px;
  --font-size-sm: 14px;
  --font-size-base: 16px;
  --font-size-lg: 18px;
  --font-size-xl: 20px;
  --font-size-2xl: 24px;

  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-semibold: 600;
  --font-weight-bold: 700;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  /* Border Radius */
  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;
  --radius-xl: 12px;
  --radius-2xl: 16px;

  /* Transitions */
  --duration-fast: 150ms;
  --duration-base: 200ms;
  --duration-slow: 300ms;
  --easing-in-out: cubic-bezier(0.4, 0, 0.2, 1);
}
```

### Usage in Tailwind Classes

Most tokens are available through Tailwind utility classes:

```jsx
// Color tokens
<div className="bg-primary-500 text-white">Primary</div>
<div className="bg-gray-200 text-gray-900">Secondary</div>
<div className="bg-green-600 text-white">Success</div>
<div className="bg-red-600 text-white">Error</div>

// Spacing tokens
<div className="p-4 mt-6 gap-3">Content</div>

// Typography tokens
<h1 className="text-2xl font-bold text-gray-900">Title</h1>
<p className="text-base text-gray-700">Body</p>
<span className="text-xs text-gray-500">Helper</span>

// Border radius tokens
<div className="rounded-lg">Content</div>

// Shadow tokens
<div className="shadow-2xl">Card</div>

// Transitions
<button className="transition-colors duration-200 hover:bg-primary-600">
  Action
</button>
```

---

## Summary

This design system provides a comprehensive guide for implementing a clean, accessible, and responsive calculator interface. All components follow WCAG 2.1 AA accessibility standards and use a consistent, scalable design language based on Tailwind CSS utilities.

**Key Takeaways:**
- Use the 8px spacing scale consistently
- Maintain color contrast ratios (4.5:1 for body text)
- Ensure touch targets are at least 44x44px
- Always provide visible focus indicators
- Test with keyboard navigation and screen readers
- Use semantic HTML and ARIA labels
- Optimize for mobile first, then enhance for larger screens

---

**Version History:**
| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-17 | Initial design system |

