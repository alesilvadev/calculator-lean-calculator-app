# Calculator-Lean Component Specifications

**Document Version:** 1.0
**Last Updated:** 2026-02-17
**Status:** Ready for Implementation
**Target Audience:** Frontend Developers

---

## 📋 Table of Contents

1. [Component Overview](#component-overview)
2. [NumberInput Component](#numberinput-component)
3. [OperationButton Component](#operationbutton-component)
4. [ActionButtons Component](#actionbuttons-component)
5. [ResultDisplay Component](#resultdisplay-component)
6. [ErrorDisplay Component](#errordisplay-component)
7. [InputSection Component](#inputsection-component)
8. [Calculator Component](#calculator-component)
9. [Accessibility Checklist](#accessibility-checklist)

---

## Component Overview

The calculator application is composed of 7 main React components organized hierarchically:

```
Calculator (Root)
├── InputSection
│   ├── NumberInput (First Number)
│   └── NumberInput (Second Number)
├── OperationButton (Add)
├── OperationButton (Subtract)
├── ActionButtons
│   ├── Button (Calculate)
│   └── Button (Clear)
└── ResultDisplay
    └── ErrorDisplay (conditional)
```

Each component is responsible for a specific UI concern and follows React best practices:
- Unidirectional data flow (props down, events up)
- Separation of concerns
- Reusable and testable units
- TypeScript for type safety

---

## NumberInput Component

### Purpose

A controlled input component for numeric values with integrated label, error handling, and accessibility features.

### Component Props

```typescript
interface NumberInputProps {
  label: string;                    // Required: Input label
  value: string;                    // Required: Current value
  onChange: (value: string) => void;  // Required: Change handler
  error?: string | null;            // Optional: Error message
  placeholder?: string;             // Optional: Placeholder text (default: "0")
  disabled?: boolean;               // Optional: Disabled state (default: false)
}
```

### Visual Structure

```
┌──────────────────────────┐
│ Label (14px, semibold)   │
│ (8px margin bottom)      │
├──────────────────────────┤
│                          │
│ Input Field (40px height)│
│ (16px placeholder text)  │
│                          │
├──────────────────────────┤
│ Error Message (12px)     │ (conditional)
│ (4px margin top)         │
└──────────────────────────┘
```

### Styling Specifications

#### Default State
```
Label:
  - Font Size: 14px (text-sm)
  - Font Weight: 500 (medium)
  - Color: gray-900
  - Margin Bottom: 8px (mb-2)
  - Display: block
  - Cursor: default

Input Field:
  - Width: 100% (w-full)
  - Height: 40px (auto from padding + text size)
  - Padding: 10px vertical, 16px horizontal (py-3 px-4)
  - Border: 2px solid gray-300 (border-2 border-gray-300)
  - Border Radius: 8px (rounded-lg)
  - Background: white (bg-white)
  - Font Size: 16px (text-base)
  - Font Weight: 500 (font-medium)
  - Color: gray-900 (text-gray-900)
  - Placeholder Color: gray-400
  - Transition: all 150ms ease (transition-colors duration-150)
  - Cursor: text
```

#### Focus State
```
Input Field:
  - Border Color: primary-500 (border-primary-500)
  - Box Shadow: 0 0 0 2px rgba(59, 130, 246, 0.2) (ring-2 ring-primary-200)
  - Outline: none
  - Background: white
  - Transition: all 150ms ease
  - Cursor: text
```

#### Error State
```
Input Field:
  - Border: 2px solid red-600 (border-2 border-red-600)
  - Background: red-50 (bg-red-50)
  - Box Shadow: 0 0 0 2px rgba(220, 38, 38, 0.2) (ring-2 ring-red-200)
  - Color: gray-900
  - Cursor: text

Error Message:
  - Font Size: 12px (text-xs)
  - Font Weight: 400 (font-regular)
  - Color: red-600 (text-red-600)
  - Margin Top: 4px (mt-1)
  - Display: block
  - Role: alert
  - aria-describedby: linked to input
```

#### Disabled State
```
Input Field:
  - Border: 2px solid gray-300
  - Background: gray-100 (bg-gray-100)
  - Color: gray-500 (text-gray-500)
  - Opacity: 100%
  - Cursor: not-allowed
  - No focus ring visible on focus
```

### Interaction Behavior

#### Typing/Input Change
```
Trigger: onChange event
Validation: Run real-time validation
Behavior:
  - Clear any existing error message
  - Update input value in parent state
  - Show validation error if value is invalid (non-empty)
  - No error shown for empty values (user is still typing)
```

#### Focus
```
Trigger: onFocus event
Behavior:
  - Show focus ring (2px primary-500)
  - No automatic clearing of errors
  - Maintain current error state
```

#### Blur
```
Trigger: onBlur event
Behavior:
  - Keep focus ring visible until Tab/Click moves focus
  - Maintain error state
  - No additional validation
```

#### Keyboard Navigation
```
Tab:    Moves focus to next focusable element
Shift+Tab: Moves focus to previous focusable element
Enter:  Triggers parent form submission (if in form)
Arrow Keys: Default number input behavior
```

### Accessibility Requirements

```
✅ Semantic HTML
   - <input type="number"> for numeric values
   - <label htmlFor="..."> for label association
   - Unique ID for each input instance

✅ ARIA Attributes
   - aria-invalid="true/false" (based on error state)
   - aria-describedby="input-error" (when error exists)
   - aria-label (if label is not visible - not applicable here)

✅ Focus Management
   - Focus outline: 2px solid primary-500, 2px offset
   - Always visible, never removed
   - Programmatically focusable

✅ Color Independence
   - Errors shown with text AND icon/symbol
   - Labels clearly identify input purpose
   - No information conveyed by color alone

✅ Touch Targets
   - Input height: 40px minimum (44px on mobile)
   - Touch-friendly padding
   - Sufficient spacing between inputs (16px)

✅ Screen Reader Support
   - Label is read when input is focused
   - Error message is announced
   - Input type is announced as "number"
   - Placeholder is read as last resort
```

### Implementation Notes

- Use `React.forwardRef` to expose DOM input for focus management
- Implement `displayName` for debugging
- Use classname utility (cn function) for conditional classes
- Step="any" allows decimal numbers
- Value should be a string for flexible input handling
- Placeholder defaults to "0" for clarity

### Example Usage

```jsx
<NumberInput
  label="First Number"
  value={firstNumber}
  onChange={handleFirstNumberChange}
  error={firstNumberError}
  placeholder="0"
/>
```

---

## OperationButton Component

### Purpose

A button component for selecting arithmetic operations (Add or Subtract) with toggle/pressed state indication.

### Component Props

```typescript
interface OperationButtonProps {
  operation: Operation;                  // "add" | "subtract"
  isSelected: boolean;                   // Current selection state
  onClick: (operation: Operation) => void; // Click handler
  label: string;                         // Button label (e.g., "➕ Add")
  disabled?: boolean;                    // Optional: Disabled state (default: false)
}
```

### Visual Variants

#### Unselected State
```
┌──────────────────────┐
│  ➕ Add              │
│  (white bg)          │
│  (gray border)       │
│  (gray-900 text)     │
└──────────────────────┘
```

#### Selected State
```
┌──────────────────────┐
│  ➕ Add              │
│  (primary-500 bg)    │
│  (primary-500 border)│
│  (white text)        │
└──────────────────────┘
```

#### Hover State (Unselected)
```
Border color changes from gray-300 to gray-400
Shadow subtly appears (optional)
```

#### Hover State (Selected)
```
Background darkens to primary-600
Border remains primary-500
```

### Styling Specifications

#### Unselected Button
```
Background: white (bg-white)
Border: 2px solid gray-300 (border-2 border-gray-300)
Text Color: gray-900 (text-gray-900)
Border Radius: 8px (rounded-lg)
Padding: 12px vertical, 16px horizontal (py-3 px-4)
Height: 40px (implicit from padding + text)
Font Size: 16px (text-base)
Font Weight: 600 (font-semibold)
Flex: 1 (flex-1) - in flex container
Transition: all 150ms ease (transition-colors duration-150)
Cursor: pointer
Box Shadow: none

Hover:
  - Border Color: gray-400 (border-gray-400)
  - Background: white (no change)
  - Transition: all 150ms ease

Active:
  - Border Color: primary-600 (border-primary-600)
  - Background: white
  - Transition: all 100ms ease

Focus:
  - Box Shadow: 0 0 0 2px white, 0 0 0 4px primary-500 (ring-2 ring-primary-500 ring-offset-2)
  - Outline: none
  - Transition: all 150ms ease
```

#### Selected Button
```
Background: primary-500 (#3b82f6) (bg-primary-500)
Border: 2px solid primary-500 (border-2 border-primary-500)
Text Color: white (text-white)
Border Radius: 8px (rounded-lg)
Padding: 12px vertical, 16px horizontal (py-3 px-4)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (font-semibold)
Flex: 1 (flex-1)
Transition: all 150ms ease
Cursor: pointer
aria-pressed: "true"

Hover:
  - Background: primary-600 (#2563eb) (bg-primary-600)
  - Border Color: primary-500 (no change)
  - Transition: all 150ms ease

Active:
  - Background: primary-700 (#1d4ed8) (bg-primary-700)
  - Border Color: primary-500
  - Transition: all 100ms ease

Focus:
  - Box Shadow: 0 0 0 2px white, 0 0 0 4px primary-400 (ring-2 ring-primary-400 ring-offset-2)
  - Outline: none
```

#### Disabled State
```
Background: gray-200 or current color
Opacity: 50% (opacity-50)
Cursor: not-allowed (cursor-not-allowed)
Text Color: gray-400
No hover effects
No focus ring visible
```

### Interaction Behavior

#### Click
```
Trigger: onClick event
Behavior:
  - Call onClick handler with operation type
  - Parent component updates isSelected state
  - Button re-renders with selected styles
  - Visual feedback: 100ms scale animation
```

#### Keyboard
```
Enter/Space:
  - Treated same as click
  - Fires onClick handler
  - Activates button

Tab:
  - Moves focus to button
  - Shows focus ring
  - Does not activate button

Arrow Keys:
  - Not used in this component
  - Allow browser default behavior
```

#### Group Behavior
```
Container: flex gap-3
Behavior:
  - Buttons share container
  - Max 2 buttons (Add/Subtract)
  - Both have flex-1 to share width equally
  - 12px gap between buttons (gap-3)
```

### Accessibility Requirements

```
✅ Semantic HTML
   - <button> element, not <div>
   - Proper button role (implicit)

✅ ARIA Attributes
   - aria-pressed="true/false" (indicates toggle state)
   - aria-label (not needed, label is visible text)

✅ Keyboard Navigation
   - Fully keyboard accessible
   - Focusable with Tab key
   - Activable with Enter/Space
   - Focus order: Add button, then Subtract button

✅ Focus Management
   - Focus outline: 2px ring (primary-500 unselected, primary-400 selected)
   - 2px offset from border
   - Always visible, never removed

✅ Color Independence
   - Selection state indicated by color AND border
   - Icon (➕ or ➖) plus text label
   - Not identified by color alone

✅ Touch Targets
   - Button height: 40px minimum
   - Flex-1 width (responsive)
   - 12px minimum gap between buttons
   - Padding provides touch-friendly surface

✅ Screen Reader Support
   - Button text is read: "Add" or "Subtract"
   - aria-pressed state is announced
   - Full context: "Add button, pressed/not pressed"
```

### Implementation Notes

- Use aria-pressed state to indicate selection
- Label should include the emoji (➕ ➖) for visual clarity
- Combine bg color + border changes for selected state
- No transform/scale animation on click (keep simple)
- Group buttons with flex container, equal width

### Example Usage

```jsx
<OperationButton
  operation="add"
  isSelected={selectedOperation === 'add'}
  onClick={handleOperationSelect}
  label="➕ Add"
/>

<OperationButton
  operation="subtract"
  isSelected={selectedOperation === 'subtract'}
  onClick={handleOperationSelect}
  label="➖ Subtract"
/>
```

---

## ActionButtons Component

### Purpose

Container component that renders Calculate and Clear buttons with responsive layout.

### Component Props

```typescript
interface ActionButtonsProps {
  onCalculate: () => void;           // Calculate button handler
  onClear: () => void;               // Clear button handler
  isCalculateDisabled: boolean;      // Calculate button disabled state
}
```

### Visual Structure

```
┌───────────────────────────────────┐
│ [  Calculate   ] [    Clear    ]  │
│   (flex: 1)        (flex: 1)      │
│   gap-3 (12px)                    │
└───────────────────────────────────┘
```

### Styling Specifications

#### Container
```
Display: flex
Flex Direction: row
Gap: 12px (gap-3)
Width: 100% (w-full)
```

#### Calculate Button (Primary Action)
```
Background: green-600 (#16a34a) (bg-green-600)
Border: none
Text Color: white (text-white)
Border Radius: 8px (rounded-lg)
Padding: 12px vertical, 16px horizontal (py-3 px-4)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (font-semibold)
Flex: 1 (flex-1)
Transition: all 200ms ease (transition-colors duration-200)
Cursor: pointer (when enabled)

States:
  Default (Enabled):
    - Background: green-600
    - Text: white
    - Cursor: pointer
    - Box Shadow: none

  Hover (Enabled):
    - Background: green-700 (#15803d) (hover:bg-green-700)
    - Transition: all 200ms ease

  Active (Enabled):
    - Background: green-800 (#166534) (active:bg-green-800)
    - Transition: all 100ms ease

  Focus (Enabled):
    - Box Shadow: 0 0 0 2px white, 0 0 0 4px green-500
    - Outline: none
    - Ring: 2px green-500 with offset

  Disabled:
    - Background: gray-200 (bg-gray-200)
    - Text Color: gray-400 (text-gray-400)
    - Cursor: not-allowed
    - Opacity: 100% (fully visible, not transparent)
    - Hover: no effect
    - Focus: focus ring visible but different color
```

#### Clear Button (Secondary Action)
```
Background: gray-200 (#e5e5e5) (bg-gray-200)
Border: none
Text Color: gray-900 (text-gray-900)
Border Radius: 8px (rounded-lg)
Padding: 12px vertical, 16px horizontal (py-3 px-4)
Height: 40px
Font Size: 16px (text-base)
Font Weight: 600 (font-semibold)
Flex: 1 (flex-1)
Transition: all 200ms ease
Cursor: pointer (always enabled)
Box Shadow: none

States:
  Default:
    - Background: gray-200
    - Text: gray-900
    - Cursor: pointer

  Hover:
    - Background: gray-300 (hover:bg-gray-300)
    - Transition: all 200ms ease

  Active:
    - Background: gray-400 (active:bg-gray-400)
    - Transition: all 100ms ease

  Focus:
    - Box Shadow: 0 0 0 2px white, 0 0 0 4px gray-500
    - Outline: none
    - Ring: 2px gray-500 with offset
```

### Interaction Behavior

#### Calculate Button Click (Enabled)
```
Trigger: onClick event
Behavior:
  - Calls onCalculate handler
  - Parent component validates inputs
  - Parent component calculates result
  - Result displays below buttons
  - Button remains interactive
```

#### Calculate Button Click (Disabled)
```
Disabled States:
  - First number is empty OR invalid
  - Second number is empty OR invalid
  - No operation selected

Trigger: onClick event
Behavior:
  - onClick does NOT fire
  - Button appears disabled
  - Cursor does not change to pointer (optional)
  - Cannot be activated by keyboard or mouse
```

#### Clear Button Click
```
Trigger: onClick event
Behavior:
  - Calls onClear handler
  - Parent component clears all state:
    - Both input fields empty
    - No operation selected
    - Result cleared
    - Errors cleared
  - Focus returns to first input
  - Button remains interactive
```

#### Keyboard Navigation
```
Tab:
  - Calculate button receives focus (first in tab order)
  - Clear button receives focus (second in tab order)
  - Shows focus ring

Enter/Space:
  - If button is focused and enabled:
    - Fires onClick handler
    - Same as mouse click

Other Keys:
  - Arrow keys: no effect
  - Letter keys: no effect
```

### Accessibility Requirements

```
✅ Semantic HTML
   - <button> elements
   - Proper button semantics

✅ ARIA Attributes
   - No ARIA needed (standard buttons)
   - Disabled state managed via disabled attribute

✅ Keyboard Navigation
   - Tab: Enter focused state
   - Space/Enter: Activate
   - Focus order: Calculate, then Clear
   - Focus always visible with ring

✅ Focus Management
   - Calculate button: ring-2 ring-green-500 ring-offset-2
   - Clear button: ring-2 ring-gray-500 ring-offset-2
   - Focus ring always visible
   - Offset prevents overlap with button border

✅ Color Independence
   - Button colors are distinct (green vs gray)
   - Text labels clearly identify purpose
   - Disabled state shown by color + cursor change
   - Not identified by color alone

✅ Touch Targets
   - Button height: 40px minimum
   - Flex-1 width (responsive, ~50% on wide screens)
   - 12px gap between buttons
   - Ample padding for touch accuracy

✅ Screen Reader Support
   - Button text is read: "Calculate" or "Clear"
   - Disabled state announced: "button, disabled"
   - Purpose is clear from text content
```

### Implementation Notes

- Buttons must never be made invisible when disabled (use opacity or color change)
- Calculate button disabled state is determined by parent (isCalculateDisabled prop)
- Clear button has no disabled state (always available)
- Use flex-1 to split container width equally between buttons
- Consistent button height (40px) across all buttons in calculator
- Focus ring offset provides clear visual separation

### Example Usage

```jsx
<ActionButtons
  onCalculate={handleCalculate}
  onClear={handleClear}
  isCalculateDisabled={!canCalculate(firstNum, secondNum, operation)}
/>
```

---

## ResultDisplay Component

### Purpose

Displays the calculation result prominently, or a message when no result is available.

### Component Props

```typescript
interface ResultDisplayProps {
  result: number | null;  // Calculation result or null
}
```

### Visual Variants

#### No Result (Initial State)
```
┌──────────────────────────┐
│                          │
│  (empty, not visible)    │
│                          │
└──────────────────────────┘
```

#### With Result
```
┌──────────────────────────┐
│  = 42                    │
│  (prominent display)     │
│                          │
└──────────────────────────┘
```

### Styling Specifications

#### Container (Result Visible)
```
Display: block (or div with conditional rendering)
Margin Top: 24px (mt-6)
Padding: 24px (p-6)
Border: 1px solid gray-200 (border border-gray-200)
Border Radius: 8px (rounded-lg)
Background: white (bg-white)
```

#### Result Text
```
Font Size: 24px (text-2xl)
Line Height: 32px
Font Weight: 600 (font-semibold)
Color: primary-700 (#1d4ed8) (text-primary-700)
Text Align: center
Letter Spacing: normal

Content Format:
  "= 42" (with equals sign prefix)
  "= 3.14" (supports decimals)
  "= -5" (supports negative numbers)
```

#### Empty State (No Result)
```
Display: none (conditionally rendered)
Or: display: hidden (not in DOM)
Or: height: 0 (collapsed)

Recommendation: Conditional rendering for cleaner DOM
```

### Interaction Behavior

#### Result Display
```
Trigger: Result calculation complete
Behavior:
  - Component receives new result prop
  - Fade in animation (200ms) - optional
  - Displays with equals sign prefix
  - Remains visible until cleared
  - Can be followed by another calculation
```

#### Result Clearance
```
Trigger: User clicks Clear button
Behavior:
  - Result set to null
  - Component re-renders
  - Result display disappears
  - Smooth fade-out transition (200ms) - optional
```

#### User Input Change
```
Trigger: User modifies input values
Behavior:
  - Parent component clears result (result = null)
  - ResultDisplay component re-renders
  - Result display disappears
  - User can see clean state for new calculation
```

### Styling Implementation

#### CSS Transition
```css
.result-display {
  transition: all 200ms ease-in-out;
}

/* When result is visible */
.result-display--visible {
  opacity: 1;
  transform: translateY(0);
}

/* When result is hidden */
.result-display--hidden {
  opacity: 0;
  transform: translateY(-4px);
  pointer-events: none;
}
```

### Accessibility Requirements

```
✅ Semantic HTML
   - <div> container or <output> element
   - Proper semantic role if using <output>

✅ ARIA Attributes
   - role="status" (optional, for dynamic result updates)
   - aria-live="polite" (optional, announces new results)
   - aria-label="Calculation result" (optional clarity)

✅ Color Contrast
   - primary-700 (#1d4ed8) on white: 7.0:1 ✅ (exceeds 4.5:1)

✅ Focus Management
   - Not a focusable element (display only)
   - No focus ring needed

✅ Screen Reader Support
   - Text "= 42" is read naturally
   - aria-live="polite" announces updates without interrupting
   - Role: status indicates this is informational
   - No action needed from user

✅ Color Independence
   - Result is text-based, always clear
   - Equals sign provides visual structure
   - Color used for emphasis but not information
```

### Implementation Notes

- Use conditional rendering (if result) for clean DOM
- Include equals sign in rendered text for clarity
- Consider aria-live="polite" for accessibility
- Simple component, no complex logic
- Can use <output> semantic element for enhanced meaning
- Transition on opacity for smooth appearance/disappearance

### Example Usage

```jsx
<ResultDisplay result={result} />

/* Renders: */
/* {result && <div className="...">= {result}</div>} */
```

---

## ErrorDisplay Component

### Purpose

Displays validation errors associated with input fields. This component is integrated into the NumberInput component rather than being standalone.

### Component Props

```typescript
interface ErrorDisplayProps {
  error: string | null;           // Error message text
  inputId: string;                // Associated input ID
}
```

### Visual Structure

```
Input Field Error:
┌──────────────────────────┐
│ (Input with red border)  │
│ (red-50 background)      │
├──────────────────────────┤
│ ⚠️ Invalid input          │ (conditional, appears below)
│    (red-600 text)        │
└──────────────────────────┘
```

### Styling Specifications

#### Error Message Container
```
Display: block
Margin Top: 4px (mt-1)
Font Size: 12px (text-xs)
Line Height: 16px
Font Weight: 400 (regular)
Color: red-600 (#dc2626) (text-red-600)
Role: alert
aria-describedby: linked to input ID
```

#### Error Icon (Optional Visual)
```
Icon: AlertCircle or similar
Size: 16x16px
Color: red-600
Display: inline (before text)
Margin Right: 4px
```

### Error Message Content

| Scenario | Error Message |
|----------|---------------|
| Empty field | (No error shown) |
| Non-numeric input | "Please enter a valid number" |
| Invalid format | "Invalid input format" |
| Out of range | "Number is too large/small" (if applicable) |

### Interaction Behavior

#### Error Appearance
```
Trigger: User inputs invalid value (non-empty)
Behavior:
  - Error message appears below input
  - Input border turns red
  - Input background turns red-50
  - Focus ring turns red
  - Error message fades in (150ms) - optional
```

#### Error Clearance
```
Trigger: User clears field OR enters valid value
Behavior:
  - Error message disappears
  - Input styling returns to default
  - Focus ring returns to blue
  - Error message fades out (150ms) - optional
```

#### Clear All
```
Trigger: User clicks Clear button
Behavior:
  - All error messages disappear
  - All input styling returns to normal
  - No errors visible
```

### Accessibility Requirements

```
✅ Association with Input
   - aria-describedby linked from input to error message
   - Error ID follows pattern: "{input-id}-error"

✅ Alert Role
   - role="alert" on error message
   - Announces error to screen readers immediately
   - Important for accessibility

✅ Color Contrast
   - red-600 (#dc2626) on white: 5.3:1 ✅

✅ Not Color-Dependent
   - Error shown with text message (not just color)
   - Icon provides additional visual cue (if included)
   - Clear messaging in plain language

✅ Screen Reader Support
   - Error text is read aloud
   - Alert role triggers announcement
   - Input marked as aria-invalid="true"
   - User knows what input has error

✅ Keyboard User Experience
   - Error visible when input has focus
   - Clear indication of problem
   - No special keyboard handling needed
```

### Implementation Notes

- Errors only shown for non-empty invalid values
- Empty field does not trigger error (user may be typing)
- Error message should be specific and actionable
- Use aria-describedby to link error to input
- Role="alert" for immediate announcement
- Consider smooth fade transition for appearance/disappearance

### Example Usage

```jsx
/* Within NumberInput component */
{hasError && (
  <p
    id={`${inputId}-error`}
    className="text-xs text-red-600 mt-1"
    role="alert"
  >
    {error}
  </p>
)}
```

---

## InputSection Component

### Purpose

Container component that manages and renders both numeric inputs (First Number and Second Number).

### Component Props

```typescript
interface InputSectionProps {
  firstNumber: string;
  secondNumber: string;
  firstNumberError: string | null;
  secondNumberError: string | null;
  onFirstNumberChange: (value: string) => void;
  onSecondNumberChange: (value: string) => void;
}

/* With forwarded ref for focus management */
type InputSectionRef = {
  firstInput: HTMLInputElement | null;
  secondInput: HTMLInputElement | null;
};
```

### Visual Structure

```
┌───────────────────────────────┐
│ First Number Label            │
│ ┌─────────────────────────┐   │
│ │ First Input (40px)      │   │
│ └─────────────────────────┘   │
│ Error message (conditional)   │
│ (16px gap to next)            │
│                               │
│ Second Number Label           │
│ ┌─────────────────────────┐   │
│ │ Second Input (40px)     │   │
│ └─────────────────────────┘   │
│ Error message (conditional)   │
└───────────────────────────────┘
```

### Styling Specifications

#### Container
```
Display: block
Width: 100% (w-full)
```

#### Input Spacing
```
Gap Between Inputs: 16px (mt-4 or gap-4)
```

#### Individual Inputs
```
Use NumberInput component (see NumberInput section)
```

### Interaction Behavior

#### First Number Input
```
Typing/Change:
  - onFirstNumberChange handler called
  - Parent state updates
  - Real-time validation
  - Error displays if invalid

Focus:
  - Focus ring appears
  - Tab order: 1st (first in form)

Clear:
  - Value set to empty string
  - Error cleared
  - Focus returns to this input
```

#### Second Number Input
```
Typing/Change:
  - onSecondNumberChange handler called
  - Parent state updates
  - Real-time validation
  - Error displays if invalid

Focus:
  - Focus ring appears
  - Tab order: 2nd (after first input)

Clear:
  - Value set to empty string
  - Error cleared
```

#### Tab Navigation
```
Tab Order:
  1. First Number input
  2. Second Number input
  3. Add button
  4. Subtract button
  5. Calculate button
  6. Clear button
```

### Accessibility Requirements

```
✅ Semantic HTML
   - Proper label association
   - Unique input IDs
   - Correct input types

✅ Focus Management
   - Both inputs are focusable
   - Focus visible with ring
   - Logical tab order maintained
   - Forward ref allows programmatic focus

✅ Error Handling
   - Errors linked to inputs via aria-describedby
   - Invalid state marked with aria-invalid
   - Error messages use role="alert"

✅ Keyboard Navigation
   - Tab moves between inputs
   - Shift+Tab moves backward
   - Both inputs fully keyboard accessible

✅ Screen Reader Support
   - Labels are read when inputs focused
   - Error messages announced
   - Input purposes clear from labels
```

### Implementation Notes

- Use React.forwardRef to expose refs to input elements
- Maintain refs object with firstInput and secondInput properties
- Allow parent to programmatically focus inputs if needed
- Each NumberInput is responsible for its own styling
- Container just handles layout and spacing
- Validate at input level (NumberInput) and form level (Calculator)

### Example Usage

```jsx
const inputSectionRef = useRef<InputSectionRef>(null);

<InputSection
  ref={inputSectionRef}
  firstNumber={firstNumber}
  secondNumber={secondNumber}
  firstNumberError={firstNumberError}
  secondNumberError={secondNumberError}
  onFirstNumberChange={handleFirstNumberChange}
  onSecondNumberChange={handleSecondNumberChange}
/>

/* Programmatic focus */
inputSectionRef.current?.firstInput?.focus();
```

---

## Calculator Component

### Purpose

Root application component that orchestrates all child components, manages state, and handles calculation logic.

### Component Props

```typescript
/* No props - this is the root component */
export const Calculator: React.FC = () => {
  // ...
};
```

### Component State

```typescript
interface CalculatorState {
  firstNumber: string;           // First numeric input
  secondNumber: string;          // Second numeric input
  operation: Operation | null;   // "add" | "subtract" | null
  result: number | null;         // Calculation result
  firstNumberError: string | null;  // Validation error for first input
  secondNumberError: string | null; // Validation error for second input
}

type Operation = 'add' | 'subtract';
```

### Visual Structure

```
┌─────────────────────────────────────────────────┐
│ Full Viewport Background (gradient)             │
│                                                 │
│  ┌───────────────────────────────────────────┐ │
│  │ Card Container (centered, max-w-md)       │ │
│  │                                           │ │
│  │ Title: "Calculator"                       │ │
│  │ (32px margin bottom)                      │ │
│  │                                           │ │
│  │ ┌─────────────────────────────────────┐  │ │
│  │ │ InputSection                        │  │ │
│  │ │  - First Number input               │  │ │
│  │ │  - Second Number input              │  │ │
│  │ └─────────────────────────────────────┘  │ │
│  │ (24px margin bottom)                      │ │
│  │                                           │ │
│  │ ┌─────────────────────────────────────┐  │ │
│  │ │ Operation Buttons (flex, gap-3)     │  │ │
│  │ │  [➕ Add]    [➖ Subtract]           │  │ │
│  │ └─────────────────────────────────────┘  │ │
│  │ (24px margin bottom)                      │ │
│  │                                           │ │
│  │ ┌─────────────────────────────────────┐  │ │
│  │ │ ActionButtons                       │  │ │
│  │ │  [Calculate]      [Clear]           │  │ │
│  │ └─────────────────────────────────────┘  │ │
│  │ (24px margin bottom)                      │ │
│  │                                           │ │
│  │ ┌─────────────────────────────────────┐  │ │
│  │ │ ResultDisplay (conditional)         │  │ │
│  │ │  = 42                               │  │ │
│  │ └─────────────────────────────────────┘  │ │
│  │                                           │ │
│  └───────────────────────────────────────────┘ │
│                                                 │
└─────────────────────────────────────────────────┘
```

### Styling Specifications

#### Page Container
```
Display: flex
Min Height: 100vh (min-h-screen)
Align Items: center
Justify Content: center
Background: gradient-to-br from-blue-50 to-indigo-100
Padding: 16px (p-4)
```

#### Card
```
Width: 100% (w-full)
Max Width: 448px (max-w-md)
Background: white (bg-white)
Border Radius: 16px (rounded-2xl)
Box Shadow: shadow-2xl
Padding: 32px (p-8)

Mobile Responsive:
  - Border Radius: 12px (rounded-xl)
  - Padding: 20px (p-5)
  - Shadow: shadow-lg
  - Margin: 16px auto
```

#### Title
```
Font Size: 24px (text-2xl)
Font Weight: 700 (font-bold)
Color: gray-900 (text-gray-900)
Text Align: center
Margin Bottom: 32px (mb-8)
```

#### Internal Spacing
```
InputSection to Operation Buttons: 24px (mt-6)
Operation Buttons to ActionButtons: 24px (mt-6)
ActionButtons to ResultDisplay: 24px (mt-6)
```

### Interaction Flow

#### 1. Initial Load
```
State:
  - All values empty
  - No operation selected
  - No result displayed
  - No errors shown

Display:
  - Two empty input fields
  - Add and Subtract buttons (unselected)
  - Calculate button (disabled)
  - Clear button (enabled)
  - No result display
```

#### 2. User Enters First Number
```
Handler: handleFirstNumberChange
State Update:
  - firstNumber = user input
  - firstNumberError = validation result (if invalid, show error)
  - result = null (clear previous result)

Display:
  - First input shows value
  - Error message appears if invalid
  - Result cleared if it existed
```

#### 3. User Selects Operation
```
Handler: handleOperationSelect
State Update:
  - operation = selected ("add" or "subtract")
  - result = null (clear previous result)

Display:
  - Selected operation button highlights
  - Unselected button returns to normal
  - Result cleared
```

#### 4. User Enters Second Number
```
Handler: handleSecondNumberChange
State Update:
  - secondNumber = user input
  - secondNumberError = validation result
  - result = null

Display:
  - Second input shows value
  - Error appears if invalid
  - Result cleared
  - Calculate button becomes enabled (if all conditions met)
```

#### 5. User Clicks Calculate
```
Handler: handleCalculate
Validation:
  - Check firstNumber valid
  - Check secondNumber valid
  - Check operation selected
  - Update error state if needed

If Valid:
  - Calculate result
  - Update state with result
  - Display result

If Invalid:
  - Show error messages
  - Keep inputs visible
  - Do not calculate
```

#### 6. Result Displayed
```
State:
  - result = number value
  - Inputs and operation remain visible
  - Can modify inputs to recalculate

Display:
  - ResultDisplay component shows "= 42"
  - User can change values and recalculate
  - Or click Clear to reset
```

#### 7. User Clicks Clear
```
Handler: handleClear
State Reset:
  - firstNumber = ""
  - secondNumber = ""
  - operation = null
  - result = null
  - firstNumberError = null
  - secondNumberError = null

Focus:
  - Programmatic focus returns to firstInput

Display:
  - All fields empty
  - No operation selected
  - No result displayed
  - No errors shown
  - Ready for new calculation
```

#### 8. Keyboard Submission
```
Event: onKeyDown (Enter key)
Trigger:
  - User presses Enter while focused on input
  - Calculate button is not disabled

Action:
  - Prevent default browser behavior
  - Call handleCalculate (same as clicking Calculate button)
  - Show result
```

### State Management Pattern

```jsx
/* State declared at Calculator level */
const [state, setState] = useState<CalculatorState>({
  firstNumber: '',
  secondNumber: '',
  operation: null,
  result: null,
  firstNumberError: null,
  secondNumberError: null,
});

/* Handlers use setState with prev state */
const handleFirstNumberChange = (value: string) => {
  setState(prev => ({
    ...prev,
    firstNumber: value,
    firstNumberError: validation.error,
    result: null,
  }));
};
```

### Accessibility Features

```
✅ Keyboard Navigation
   - Tab order flows naturally
   - Enter submits form
   - No keyboard traps
   - Focus indicators visible

✅ Error Handling
   - Errors linked to inputs
   - aria-invalid states updated
   - Error messages read by screen readers
   - Clear, actionable error text

✅ Semantic HTML
   - <h1> for title
   - <button> for buttons
   - <input> with proper types
   - <label> for input labels

✅ Screen Reader Support
   - Page structure is logical
   - Headings define hierarchy
   - Labels describe inputs
   - Status updates announced

✅ Focus Management
   - Focus returns to first input after clear
   - Focus visible on all interactive elements
   - Logical focus order maintained

✅ Color Contrast
   - All text meets 4.5:1 minimum
   - Buttons distinct and accessible
   - Errors clearly marked
```

### Implementation Notes

- Use TypeScript strict mode for type safety
- All handlers are arrow functions in component
- Use refs for focus management
- Separate validation logic to utility functions
- Handle both keyboard and mouse interactions
- Maintain clear component hierarchy
- Props flow down, events bubble up (React pattern)

### Example Structure

```jsx
export const Calculator: React.FC = () => {
  const [state, setState] = useState<CalculatorState>({...});
  const inputSectionRef = useRef<InputSectionRef>(null);

  const handleFirstNumberChange = (value: string): void => {...};
  const handleSecondNumberChange = (value: string): void => {...};
  const handleOperationSelect = (operation: Operation): void => {...};
  const handleCalculate = (): void => {...};
  const handleClear = (): void => {...};
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>): void => {...};

  return (
    <div className="..." onKeyDown={handleKeyDown}>
      <h1>Calculator</h1>
      <InputSection {...props} />
      <OperationButton {...props} />
      <OperationButton {...props} />
      <ActionButtons {...props} />
      <ResultDisplay {...props} />
    </div>
  );
};
```

---

## Accessibility Checklist

### Complete Accessibility Verification

Before marking components as production-ready, verify:

### Color & Contrast
- ✅ All text meets 4.5:1 contrast (normal) or 3:1 (large)
- ✅ Errors not identified by color alone
- ✅ Buttons distinct in color and shape
- ✅ Focus indicators visible (ring, not removal)
- ✅ Color blindness: app works in grayscale

### Keyboard Navigation
- ✅ Tab moves forward through elements
- ✅ Shift+Tab moves backward
- ✅ Enter/Space activates buttons
- ✅ Focus order is logical (left-to-right, top-to-bottom)
- ✅ No keyboard traps (user can always tab away)
- ✅ Focus indicator visible on all focusable elements
- ✅ Focus indicator never removed

### Interactive Elements
- ✅ All buttons are `<button>` elements (not divs)
- ✅ All clickable items are keyboard accessible
- ✅ Links open in same tab (not applicable here)
- ✅ Touch targets are 44x44px minimum (mobile)
- ✅ Touch targets are 40x40px minimum (desktop)

### Forms & Inputs
- ✅ All inputs have associated labels
- ✅ Labels use `<label htmlFor="...">`
- ✅ Error messages linked with `aria-describedby`
- ✅ Required fields marked (if applicable)
- ✅ Input type matches data type (number)
- ✅ Placeholder is not used as label

### Screen Readers
- ✅ Semantic HTML used throughout
- ✅ ARIA attributes used correctly (not redundantly)
- ✅ aria-invalid and aria-describedby on inputs
- ✅ aria-pressed on toggle buttons
- ✅ role="alert" on error messages
- ✅ alt text on images (if applicable)
- ✅ No ARIA abuse (e.g., role="button" on divs)
- ✅ Page title describes page content

### Mobile Accessibility
- ✅ Text zoom to 200% works
- ✅ No horizontal scrolling forced
- ✅ Touch targets have adequate spacing
- ✅ Input type is correct for mobile keyboards
- ✅ Focus indicators visible on mobile

### Focus Management
- ✅ Focus is visible at all times
- ✅ Focus indicator has 2px offset
- ✅ Focus follows user interaction
- ✅ Returning to input after clear

### Responsive Design
- ✅ Mobile (320px) - readable, usable
- ✅ Tablet (768px) - proper layout
- ✅ Desktop (1024px) - optimal layout
- ✅ No content cutoff at any breakpoint
- ✅ Touch-friendly on mobile, pointer-friendly on desktop

### Testing Tools
- Chrome DevTools - Lighthouse Accessibility audit
- WAVE browser extension - WCAG errors
- axe DevTools - Automated accessibility checks
- Keyboard-only testing - Tab through entire interface
- Screen reader testing - NVDA (Windows), JAWS (Windows), VoiceOver (Mac)
- Color contrast checker - WebAIM Contrast Checker

---

## Summary

This component specification document provides detailed implementation guidance for each component in the calculator application. Each component is designed to be:

- **Accessible:** WCAG 2.1 AA compliant
- **Reusable:** Self-contained with clear responsibilities
- **Testable:** Predictable behavior and clear props
- **Maintainable:** Well-documented and typed
- **Performant:** Minimal re-renders and optimized styles

All components follow React best practices and leverage Tailwind CSS for consistent, accessible styling.

---

**Version History:**
| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-17 | Initial component specifications |

