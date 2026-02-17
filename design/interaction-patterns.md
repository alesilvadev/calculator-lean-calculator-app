# Calculator-Lean Interaction Patterns

**Document Version:** 1.0
**Last Updated:** 2026-02-17
**Status:** Ready for Implementation
**Target Audience:** Frontend Developers

---

## 📋 Table of Contents

1. [Interaction Overview](#interaction-overview)
2. [User Input Interactions](#user-input-interactions)
3. [Form Submission & Validation](#form-submission--validation)
4. [Error Handling](#error-handling)
5. [Loading States](#loading-states)
6. [Calculation Flow](#calculation-flow)
7. [State Transitions](#state-transitions)
8. [Keyboard Interactions](#keyboard-interactions)
9. [Mouse/Touch Interactions](#mousetoucg-interactions)
10. [Notifications & Feedback](#notifications--feedback)
11. [Transitions & Animations](#transitions--animations)
12. [Accessibility in Interactions](#accessibility-in-interactions)

---

## Interaction Overview

### Application Interaction Model

The calculator uses a **reactive state management model**:

```
User Action
    ↓
Event Handler
    ↓
State Update
    ↓
Component Re-render
    ↓
Visual Feedback
```

### Core Interactions

| Interaction | Trigger | Feedback | Result |
|------------|---------|----------|--------|
| **Type in input** | User types number | Real-time validation | State updates, error appears if invalid |
| **Select operation** | Click Add/Subtract | Button highlights | Operation stored in state |
| **Click Calculate** | Click button | Visual feedback (if enabled) | Result calculated and displayed |
| **Click Clear** | Click button | Visual feedback | State reset, focus returns to first input |
| **Press Enter** | Enter key in input | Button activation | Triggers calculate (if enabled) |

### User Mental Model

```
1. Enter two numbers (inputs validate in real-time)
2. Choose an operation (button highlights selection)
3. Click Calculate (result appears)
4. Can click Clear to start over
5. Or enter new values to recalculate
```

---

## User Input Interactions

### Text Input Interaction

#### Typing a Number

```
Event Sequence:
  1. User focuses input field
     → Focus ring appears (2px primary-500)
     → Cursor visible in input

  2. User types number (e.g., "42")
     → onChange event fires
     → Input value updates immediately
     → Validation runs in real-time

  3. Validation result:
     ✅ Valid number:
        - No error message
        - Input border stays gray-300
        - Input background stays white

     ❌ Invalid entry (non-numeric):
        - Error message appears below input
        - Input border turns red-600
        - Input background turns red-50
        - aria-invalid set to "true"

  4. User continues typing or moves to next field
     → onChange continues firing
     → Validation continuous
```

#### Clearing an Input

```
Methods:
  1. Manual Delete
     - User selects text and presses Delete/Backspace
     - onChange fires with empty value
     - Error cleared (empty is not shown as error)
     - Input returns to default styling

  2. Programmatic Clear
     - User clicks Clear button
     - All inputs set to ""
     - All errors cleared
     - Focus returns to first input
```

#### Input Type: Number

```
type="number" Properties:
  - Browser shows numeric keyboard on mobile
  - Up/Down arrows for increment/decrement
  - Spinner buttons on desktop (browser-specific)
  - step="any" allows any decimal precision

Validation:
  - HTML5 validation: works but not shown by default
  - Custom validation: implemented for UX
  - Both: can be used together

Mobile Behavior:
  - Numeric keyboard shows on tap
  - 16px font prevents auto-zoom
  - Decimal point available in keyboard
```

### Input Event Handling

#### onChange Event

```javascript
/* Every keystroke triggers onChange */
handleFirstNumberChange = (value: string) => {
  // Validation happens here
  const validation = validateNumberInput(value);

  setState(prev => ({
    ...prev,
    firstNumber: value,
    firstNumberError: validation.error,
    result: null,  // Clear previous result
  }));
};

/* Validation rules:
   - Empty: no error (user typing)
   - Non-numeric: show error
   - Valid number: no error
*/
```

#### Validation Timing

```
When to Validate:

✅ onChange (Real-time):
   - Shows error immediately for invalid input
   - Only shows error if value is not empty
   - Allows user to see feedback while typing
   - Can continue typing to fix error

✅ onBlur (On field leave):
   - Not used in calculator (onChange is sufficient)
   - Would validate when user moves to next field

✅ onSubmit (On Calculate button):
   - Double-check before calculation
   - Show errors if not already shown
   - Prevent calculation if invalid

Recommendation: onChange + onSubmit (defensive programming)
```

### Input Focus Behavior

#### Focus Appearance

```
Default State:
  - Border: 2px solid gray-300
  - Background: white
  - No ring/shadow

Focus State:
  - Border: 2px solid primary-500
  - Background: white
  - Ring: 2px solid primary-200 (inner glow)
  - Transition: all 150ms ease

Focus + Error State:
  - Border: 2px solid red-600
  - Background: red-50
  - Ring: 2px solid red-200
  - Error message visible below
```

#### Tab Navigation Between Inputs

```
Sequence:
  1. User presses Tab from first input
  2. First input loses focus
     → Focus ring disappears
     → Input returns to default styling

  3. Focus moves to second input
     → Focus ring appears (primary-500)
     → Any existing error in second input remains visible

  4. User presses Tab again
     → Focus moves to Add button

Natural Tab Order:
  1. First Number input
  2. Second Number input
  3. Add operation button
  4. Subtract operation button
  5. Calculate button
  6. Clear button
```

#### Programmatic Focus

```javascript
/* After clicking Clear button */
const handleClear = () => {
  setState({ /* reset state */ });

  // Return focus to first input
  setTimeout(() => {
    inputSectionRef.current?.firstInput?.focus();
  }, 0);
};

/* Why setTimeout:
   - Ensures DOM is updated first
   - Then focus is applied
   - Prevents focus loss
*/
```

---

## Form Submission & Validation

### Validation Strategy

The calculator validates at two points:

```
1. Real-time (onChange):
   - Immediate feedback to user
   - Error shown for invalid input
   - No calculation triggered

2. On Submit (Calculate button click or Enter key):
   - Final validation check
   - Prevent calculation if invalid
   - Show errors if not already visible
```

### Validation Rules

#### First Number & Second Number

```javascript
validateNumberInput(value: string) {
  // Rule 1: Empty values have no error
  if (value === '') {
    return { isValid: false, error: null };
  }

  // Rule 2: Try to parse as number
  const num = parseFloat(value);
  if (isNaN(num)) {
    return {
      isValid: false,
      error: "Please enter a valid number"
    };
  }

  // Rule 3: Valid number
  return { isValid: true, error: null };
}

/* Result:
   - Empty: no error (allow typing)
   - "abc": error shown
   - "42": valid
   - "3.14": valid
   - "-5": valid
*/
```

#### Operation Selection

```javascript
/* Validation:
   - Must have operation selected
   - Can switch operation anytime
   - No error state (button shows selection)
*/

canCalculate(firstNumber, secondNumber, operation) {
  // Must have both inputs with values
  if (!firstNumber || !secondNumber) return false;

  // Must have valid numbers
  const firstValid = validateNumberInput(firstNumber).isValid;
  const secondValid = validateNumberInput(secondNumber).isValid;
  if (!firstValid || !secondValid) return false;

  // Must have operation selected
  if (!operation) return false;

  return true;
}
```

### Error Message Display

#### When to Show Errors

```
✅ Show Error:
   - Input is non-empty AND invalid
   - User typed an invalid value
   - User tried to calculate with invalid input

❌ Don't Show Error:
   - Input is empty (user may still be typing)
   - User just cleared the field
   - No attempt to submit/calculate

Error Persistence:
   - Stays visible until value is corrected
   - Clears when:
     a) User fixes the input
     b) User clicks Clear button
     c) User clears the field
```

#### Error Message Content

```
Error: "Please enter a valid number"

Scenarios:
  - User types "abc" → Error shows
  - User types "1a2" → Error shows
  - User types "1.2.3" → Parser handles, may be valid or invalid
  - User types "🔢" → Not numeric, error shows
  - User types "-42" → Valid number, no error
  - User types "3.14159" → Valid number, no error
```

### Submit Validation Flow

#### Calculate Button Click

```javascript
const handleCalculate = () => {
  // Step 1: Validate both inputs
  const firstValidation = validateNumberInput(state.firstNumber);
  const secondValidation = validateNumberInput(state.secondNumber);

  // Step 2: Update error state
  setState(prev => ({
    ...prev,
    firstNumberError: firstValidation.error,
    secondNumberError: secondValidation.error,
  }));

  // Step 3: Check all conditions
  if (!firstValidation.isValid ||
      !secondValidation.isValid ||
      !state.operation) {
    return; // Stop here, don't calculate
  }

  // Step 4: Calculate
  const firstNum = parseFloat(state.firstNumber);
  const secondNum = parseFloat(state.secondNumber);
  const result = calculate(firstNum, secondNum, state.operation);

  // Step 5: Update result
  setState(prev => ({
    ...prev,
    result,
  }));
};

/* Execution:
   If valid → calculate() runs → result displayed
   If invalid → error shown → calculation prevented
*/
```

---

## Error Handling

### Error States

#### Input Validation Error

```
Trigger: Non-numeric input (onChange or on Calculate)

Visual Feedback:
  Input Field:
    - Border: 2px solid red-600
    - Background: red-50
    - Focus ring: red-200 (instead of blue)

  Error Message:
    - Text: "Please enter a valid number"
    - Font Size: 12px (text-xs)
    - Color: red-600
    - Margin Top: 4px
    - Role: alert (announced to screen readers)
    - aria-describedby: linked to input

Associated Aria:
    - aria-invalid="true" on input
    - aria-describedby="input-error" linking to error message

User Action to Clear:
    - Type valid number
    - Delete entire value (empty has no error)
    - Click Clear button (clears all)
```

#### Missing Operation Error

```
Trigger: User tries to calculate without operation

Behavior:
  - Calculate button disabled (visual + functional)
  - Hover over button → no change
  - Click button → no action
  - No error message (button state indicates problem)

Visual Indication:
  - Button appears grayed out (bg-gray-200, text-gray-400)
  - Cursor: not-allowed
  - No error text (obvious from button state)

User Action to Fix:
  - Click either Add or Subtract button
  - Selection button highlights
  - Calculate button becomes enabled
  - Can now click Calculate
```

#### Missing Input Error

```
Trigger: User tries to calculate with empty field

Behavior:
  - Calculate button disabled
  - No error message (button state shows this)
  - Empty fields not shown as errors

Visual Indication:
  - Button grayed out (disabled)
  - Input fields appear normal (empty is OK while typing)

User Action to Fix:
  - Type number in empty field
  - Button becomes enabled
  - Can now calculate
```

### Error Recovery

#### User Recovery Path

```
Scenario 1: Invalid Input
  1. User types "abc"
  2. Error appears: "Please enter a valid number"
  3. Error input highlighted (red)
  4. User corrects: types "42"
  5. Error disappears (onChange validation)
  6. Input returns to normal styling
  7. Calculate button enables
  8. Can proceed

Scenario 2: Empty Field
  1. User tries to calculate
  2. Calculate button is disabled (no error shown)
  3. User realizes they haven't entered both numbers
  4. User types number in empty field
  5. Button enables
  6. User can calculate

Scenario 3: No Operation Selected
  1. User enters both numbers
  2. Forgets to select operation
  3. Calculate button disabled
  4. User clicks either Add or Subtract
  5. Button highlights (selected state)
  6. Calculate button enables
  7. User can calculate

Scenario 4: Start Over
  1. User realizes they made mistakes
  2. User clicks Clear button
  3. All fields clear
  4. All errors disappear
  5. Focus returns to first input
  6. Can start fresh
```

#### Error Prevention

```
✅ Smart Default States:
   - Calculate button starts disabled
   - No operation pre-selected
   - Empty fields OK while typing
   - Encourages user to fill in all requirements

✅ Real-time Feedback:
   - Errors show immediately as user types
   - User sees problem before trying to submit
   - Reduces frustration

✅ Clear Visual States:
   - Buttons show selection/disabled states clearly
   - Errors shown with color + text
   - No guessing about what's wrong

✅ Easy Recovery:
   - One Clear button to reset everything
   - Simple validation rules
   - Direct path to fix issues
```

---

## Loading States

### Are Loading States Needed?

**NO** - Calculations are instant.

```
Why No Loading State:
  - Calculation happens immediately in browser
  - No network request
  - No async operation
  - Result appears instantly

Behavior:
  - User clicks Calculate
  - Result displays immediately (< 1ms)
  - No spinner/loading indicator needed
  - User sees instant feedback

Performance:
  - Addition: milliseconds
  - Subtraction: milliseconds
  - No delay for user experience
```

### Button States During Calculation

```
The Calculate button doesn't change state during calculation:

Before Click:
  - bg-green-600 (enabled, if conditions met)
  - Cursor: pointer
  - Clickable

During Click:
  - No change (instant calculation)
  - No spinner on button
  - No state change

After Click:
  - Still bg-green-600
  - Still enabled
  - User can click again or modify inputs
  - Result visible below

If Disabled:
  - bg-gray-200 (disabled appearance)
  - Cursor: not-allowed
  - No click action
  - Stays disabled until all conditions met
```

### Result Appearance

```
Result Display Timing:

  Calculate Button Click
        ↓ (instant)
  Calculation (< 1ms)
        ↓ (instant)
  Result Display Appears
        ↓ (200ms fade transition)
  Result Fully Visible

No loading state needed because:
  - Result available immediately
  - Transition animation provides feedback
  - User sees result quickly
```

---

## Calculation Flow

### Complete Calculation User Journey

#### Step 1: Initial State

```
User sees:
  - "Calculator" title
  - Two empty input fields
  - Add and Subtract buttons (unselected)
  - Calculate button (disabled)
  - Clear button (enabled)
  - No result displayed

User thinks:
  "I need to enter two numbers and pick an operation"
```

#### Step 2: Enter First Number

```
User Action:
  - Clicks first input field
  - Starts typing "42"

System Response:
  onChange event fires:
    - firstNumber = "42"
    - Validation: valid number
    - firstNumberError = null
    - result = null (clear previous)

Display Updates:
  - Input shows "42"
  - No error message
  - Input styling normal
  - Calculate button still disabled (need second number + operation)
```

#### Step 3: Enter Second Number

```
User Action:
  - Clicks second input field
  - Types "8"

System Response:
  onChange event fires:
    - secondNumber = "8"
    - Validation: valid number
    - secondNumberError = null
    - result = null

Display Updates:
  - Second input shows "8"
  - No error message
  - Calculate button still disabled (need operation)

User Status:
  - "I have two numbers, but I need to pick an operation"
```

#### Step 4: Select Operation

```
User Action:
  - Clicks "Add" button

System Response:
  handleOperationSelect fires:
    - operation = "add"
    - result = null

Display Updates:
  - Add button highlights (bg-primary-500, text-white)
  - Subtract button unselected (white bg)
  - Calculate button becomes ENABLED (all conditions met)

Check: canCalculate()
  ✓ firstNumber: "42" (valid)
  ✓ secondNumber: "8" (valid)
  ✓ operation: "add" (selected)
  ✓ Calculate button enabled (bg-green-600)
```

#### Step 5: Calculate

```
User Action:
  - Clicks Calculate button (now enabled)

System Response:
  handleCalculate fires:
    1. Validates both inputs (already know they're valid)
    2. Calculates: 42 + 8 = 50
    3. Updates state: result = 50

Display Updates:
  - Result section appears
  - Text: "= 50"
  - Centered, prominent display
  - All inputs remain visible
  - Can modify and recalculate

User Action Options:
  a) Modify first number → result clears, inputs update
  b) Modify second number → result clears, inputs update
  c) Change operation → result clears, can recalculate
  d) Click Clear → everything resets, fresh start
  e) Do nothing → result stays displayed
```

#### Step 6: Clear / New Calculation

```
User Action:
  - Modifies first number to "50"

System Response:
  onChange fires:
    - firstNumber = "50"
    - result = null (cleared automatically)

Display Updates:
  - Result disappears
  - First input shows new value
  - Can modify second number
  - Can click Calculate to recalculate with new values

Or User Clicks Clear:

System Response:
  handleClear fires:
    - All state reset to initial
    - firstNumber = ""
    - secondNumber = ""
    - operation = null
    - result = null
    - Errors cleared

Display Updates:
  - All inputs empty
  - Buttons unselected
  - Calculate button disabled
  - Result disappeared
  - Focus returns to first input
  - Ready for new calculation
```

### Common Calculation Scenarios

#### Scenario: Simple Addition

```
1. Enter: 5
2. Enter: 3
3. Select: Add
4. Click: Calculate
5. Result: = 8
```

#### Scenario: Negative Numbers

```
1. Enter: 10
2. Enter: 15
3. Select: Subtract
4. Click: Calculate
5. Result: = -5
```

#### Scenario: Decimals

```
1. Enter: 3.14
2. Enter: 2.86
3. Select: Add
4. Click: Calculate
5. Result: = 6 (or 6.0, depending on implementation)
```

#### Scenario: Recalculate

```
1. Calculate 10 + 5 = 15
2. Change operation to Subtract
3. Result clears
4. Click Calculate
5. Result: = 5
```

#### Scenario: Correction

```
1. Enter 42 (meant to enter 24)
2. Clear field and re-enter 24
3. Continue calculation
```

---

## State Transitions

### State Diagram

```
┌─────────────────────────────────────────────────────┐
│                   EMPTY STATE                       │
│  firstNumber: ""                                    │
│  secondNumber: ""                                   │
│  operation: null                                    │
│  result: null                                       │
│  errors: null                                       │
│                                                     │
│  Button: Calculate DISABLED                         │
│  Display: No result                                 │
└─────────────────┬───────────────────────────────────┘
                  │
                  │ User types first number
                  ↓
┌─────────────────────────────────────────────────────┐
│              FIRST NUMBER ENTERED                   │
│  firstNumber: "42"                                  │
│  secondNumber: ""                                   │
│  operation: null                                    │
│  result: null                                       │
│                                                     │
│  Button: Calculate DISABLED                         │
│  Display: No result                                 │
└─────────────┬─────────────────┬─────────────────────┘
              │                 │
              │ Invalid input   │ Clear
              ↓                 ↓
         [ERROR STATE]    [EMPTY STATE]
              │
              │ Fix input
              └──→ [FIRST NUMBER ENTERED]

┌─────────────────────────────────────────────────────┐
│              OPERATION SELECTED                     │
│  firstNumber: "42"                                  │
│  secondNumber: ""                                   │
│  operation: "add"                                   │
│  result: null                                       │
│                                                     │
│  Button: Calculate DISABLED                         │
│  Display: No result                                 │
└─────────────┬────────────────────────────────────────┘
              │
              │ User types second number
              ↓
┌─────────────────────────────────────────────────────┐
│          READY TO CALCULATE                         │
│  firstNumber: "42"                                  │
│  secondNumber: "8"                                  │
│  operation: "add"                                   │
│  result: null                                       │
│                                                     │
│  Button: Calculate ENABLED ✅                       │
│  Display: No result yet                             │
└─────────────┬────────────────────────────────────────┘
              │
              │ Click Calculate or press Enter
              ↓
┌─────────────────────────────────────────────────────┐
│          RESULT DISPLAYED                           │
│  firstNumber: "42"                                  │
│  secondNumber: "8"                                  │
│  operation: "add"                                   │
│  result: 50                                         │
│                                                     │
│  Button: Calculate ENABLED                         │
│  Display: = 50 ✅                                   │
└─────────────┬──────────────┬────────────────────────┘
              │              │
              │ Modify input │ Click Clear
              ↓              ↓
    [INPUT UPDATED]  [EMPTY STATE]
    (result clears)
```

### State Update Patterns

#### Pattern 1: Input Change

```javascript
setState(prev => ({
  ...prev,
  firstNumber: value,           // Update input
  firstNumberError: error,       // Update validation
  result: null,                  // Clear result on input change
}));

/* Key: result is always cleared when input changes */
```

#### Pattern 2: Operation Selection

```javascript
setState(prev => ({
  ...prev,
  operation: selectedOp,         // Update operation
  result: null,                  // Clear result when changing operation
}));

/* Key: result is cleared when operation changes */
```

#### Pattern 3: Calculation

```javascript
setState(prev => ({
  ...prev,
  result: calculatedValue,       // Set result
  // Other state remains unchanged
}));

/* Key: only result is updated on calculate */
```

#### Pattern 4: Clear All

```javascript
setState({
  firstNumber: '',
  secondNumber: '',
  operation: null,
  result: null,
  firstNumberError: null,
  secondNumberError: null,
});

/* Key: all state reset to initial */
```

---

## Keyboard Interactions

### Keyboard Navigation

#### Tab Key Navigation

```
Tab Order:
  1. First Number input
     Tab → focus next

  2. Second Number input
     Tab → focus next

  3. Add button
     Tab → focus next

  4. Subtract button
     Tab → focus next

  5. Calculate button
     Tab → focus next

  6. Clear button
     Tab → wraps to first (or browser handles)

Shift+Tab:
  - Moves backward through same order
  - Starting from any element

Focus Indicators:
  - All elements show 2px ring on focus
  - Color varies (blue, green, gray)
  - Always visible, never removed
```

#### Enter Key

```
When User Presses Enter:

In Input Field (with focus):
  - Event: onKeyDown on Calculator container
  - Condition: e.key === 'Enter'
  - Action: If Calculate button is enabled
             → Prevent default
             → Call handleCalculate()
             → Display result

In Button (focused):
  - Enter activates button (browser default)
  - No special handling needed
  - Button's onClick fires

Example:
  User in first input → presses Enter
  → Calculator button handler fires
  → handleCalculate() runs
  → Result displayed (if valid)
```

#### Space Key

```
When Button Has Focus:

Space Pressed:
  - Browser fires onClick on button
  - No special handling needed
  - Button's onClick fires

Example:
  User tabs to Calculate button → presses Space
  → onClick fires
  → handleCalculate() runs
  → Result displayed
```

#### Arrow Keys

```
In Number Input:
  - Up/Down arrows: increment/decrement value (HTML5 behavior)
  - Left/Right arrows: move cursor in input
  - Browser default behavior applies

No Special Handling:
  - Arrow keys not intercepted
  - Standard input behavior
  - User familiar behavior
```

#### Escape Key

```
Not Used:
  - No modals to close
  - No dropdowns to close
  - No special escape behavior

Could Add (Optional):
  - Escape to clear all (similar to Clear button)
  - But not required for MVP

Current: No escape handling
```

### Keyboard Implementation

```javascript
const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
  if (e.key === 'Enter' && !isCalculateDisabled) {
    e.preventDefault();
    handleCalculate();
  }
};

/* Applied to:
   - Root calculator div
   - Catches Enter from any descendant input

   - preventDefault: prevents browser form submission
   - Check isCalculateDisabled: only submit if valid
   - Call handleCalculate: same as button click
*/
```

### Keyboard User Flow

```
Keyboard-Only User Path:

1. Tab → First input focused
2. Type: "42"
3. Tab → Second input focused
4. Type: "8"
5. Tab → Add button focused
6. Space → Operation selected, Add highlighted
7. Tab → Tab → Tab → Calculate button focused
8. Enter → Calculation runs
9. Result displayed: "= 50"

All interactions work with keyboard:
  ✅ Can enter data
  ✅ Can select operation
  ✅ Can calculate
  ✅ Can clear (tab to Clear button, press Enter)

No Mouse/Touch Required!
```

---

## Mouse/Touch Interactions

### Mouse Interactions

#### Hover Effects

```
Button Hover States:

Primary Button (Calculate):
  - Default: bg-green-600
  - Hover: bg-green-700 (darker)
  - Transition: 200ms ease
  - Cursor: pointer

Secondary Button (Clear):
  - Default: bg-gray-200
  - Hover: bg-gray-300 (darker)
  - Transition: 200ms ease
  - Cursor: pointer

Operation Button (Unselected):
  - Default: white bg, gray border
  - Hover: border-gray-400 (slightly darker)
  - Transition: 200ms ease
  - Cursor: pointer

Operation Button (Selected):
  - Default: primary-500 bg
  - Hover: primary-600 (darker)
  - Transition: 200ms ease
  - Cursor: pointer

Input Field:
  - Default: gray-300 border
  - Hover: no change (not interactive until focused)
  - Focus: primary-500 border

Disabled Button:
  - Hover: no change
  - Cursor: not-allowed
  - No color change
```

#### Click Interactions

```
Button Click:
  - User clicks button
  - Focus may or may not move (depends on browser)
  - onClick handler fires
  - Action executes
  - Visual feedback (color change)

Input Click:
  - User clicks input
  - Focus moves to input
  - Focus ring appears (primary-500)
  - Keyboard cursor appears
  - Ready for typing

Link/Navigation Click:
  - Not used (no navigation)
```

### Touch Interactions (Mobile/Tablet)

#### Touch Targets

```
Size Requirements:
  - Minimum: 44x44px (mobile), 40x40px (desktop)
  - Calculated: Padding + Text Height
  - All buttons: 40px height
  - All inputs: 40px height
  - Touch area: 44x44px effective (with padding)

Button Touch Target:
  - Button height: 40px
  - Padding: 12px vertical = 24px total
  - Text height: ~16px
  - Effective: 40px total height ✅
  - Touch friendly ✅

Input Touch Target:
  - Input height: 40px
  - Effective touch area: 40x100% (full width)
  - Vertical: 40px ✅
  - Horizontal: Full width (flex-1 or 100%)
  - Easy to tap ✅

Spacing Between Elements:
  - Gap between buttons: 12px (gap-3)
  - Gap between inputs: 16px (mt-4)
  - Sufficient for accurate touch targeting ✅
```

#### Touch Feedback

```
Visual Feedback on Touch:

1. Tap on Button:
   - Button darkens immediately
   - Visual confirmation of touch
   - Color change: 100-150ms
   - On release: returns to normal

2. Tap on Input:
   - Input border changes to primary-500
   - Focus ring appears
   - Virtual keyboard appears (system)
   - Ready for typing

3. Tap Outside (e.g., background):
   - Focused element loses focus
   - Focus ring disappears
   - Keyboard may close (system behavior)

No Haptic Feedback:
  - Not implemented (platform-dependent)
  - Visual feedback sufficient
  - Standard mobile interaction
```

#### Touch Gestures

```
Supported Gestures:

✅ Tap:
   - Touch and release on button/input
   - Triggers click event
   - Standard behavior

✅ Long Tap:
   - Not used (no context menu)
   - Browser default behavior

✅ Pinch/Zoom:
   - User can pinch to zoom (accessibility)
   - Input font-size: 16px (prevents auto-zoom)
   - No viewport constraints prevent zoom

✅ Scroll:
   - Not needed (content fits screen)
   - If needed, browser handles automatically

❌ Swipe:
   - Not used (single page app)
   - No drawer/navigation to swipe open

❌ Double-Tap:
   - Not used (no zoom needed)
```

### Touch + Keyboard (Mobile)

```
Mobile Workflow:

1. User taps first input
   → Input focused
   → Virtual keyboard appears
   → Bottom of screen shows keyboard

2. User types number
   → onChange fires
   → Validation runs
   → Input updates
   → Keyboard visible, input above keyboard

3. User taps second input
   → Keyboard slides to new input
   → Second input focused
   → First input above keyboard

4. User taps operation button
   → Keyboard may close (browser dependent)
   → Operation selected
   → Button highlights

5. User taps Calculate button
   → Keyboard may close
   → Result calculated
   → Result displays

Keyboard Accommodation:
  - Content not hidden by keyboard
  - Inputs not covered
  - Result visible above keyboard
  - Browser handles scroll if needed
```

---

## Notifications & Feedback

### Visual Feedback Types

#### 1. Error Message (Inline)

```
When: Invalid input detected
Where: Below input field
Style:
  - Font: 12px, red-600 color
  - Role: alert (announces immediately)
  - Margin: 4px top
  - Always visible (not hidden)

Content:
  - "Please enter a valid number"
  - Clear, actionable message
  - Plain language

Disappears When:
  - User corrects input
  - User clicks Clear
  - User clears the field
```

#### 2. Button State (Visual)

```
When: Calculate button disabled
Where: On Calculate button itself
Style:
  - Color: gray-200 background, gray-400 text
  - Cursor: not-allowed
  - Opacity: not changed (fully visible)

Indicates:
  - Missing input
  - Invalid input
  - No operation selected
  - Cannot calculate

Action: User sees disabled state, fills in missing info

No Toast/Alert: Not needed (button state is clear)
```

#### 3. Selection Highlight (Button)

```
When: Operation selected
Where: On selected button
Style:
  - Background: primary-500 (blue)
  - Text: white
  - Border: primary-500
  - aria-pressed: "true"

Indicates:
  - Operation is selected
  - User can proceed to calculate

Transitions From:
  - Unselected: white bg, gray border
  - To Selected: blue bg (150ms)
```

#### 4. Focus Indicator (Ring)

```
When: Element receives focus
Where: Around element
Style:
  - Ring: 2px solid (color varies)
  - Offset: 2px from element
  - Smooth transition: 150ms
  - Always visible

Colors:
  - Input: primary-500 blue
  - Add button: primary-500 blue
  - Calculate: green-500 green
  - Clear: gray-500 gray

Indicates:
  - Element is focused
  - Can interact with keyboard
  - Clear visual target
```

#### 5. Result Display

```
When: Calculation complete
Where: Below action buttons
Style:
  - Font: 24px, semibold, primary-700 color
  - Container: light border, subtle shadow
  - Padding: 24px
  - Transition: 200ms fade in

Content:
  - "= 50"
  - Equals sign prefix
  - Centered, prominent

Disappears When:
  - Input value changes
  - Operation changes
  - User clicks Clear
  - User starts new calculation
```

### Real-Time Feedback

```
As User Types:

Input: "1"
  → Validation: valid
  → Display: no error
  → Status: OK

Input: "1a"
  → Validation: invalid
  → Display: error appears "Please enter a valid number"
  → Status: Error shown

Input: "1a" → (delete 'a') → "1"
  → Validation: valid
  → Display: error disappears
  → Status: back to OK

Key: User sees feedback immediately while typing
     No need to submit to see if input is valid
```

### No Notification Types (Intentionally Omitted)

```
❌ Toast Messages:
   - Not used (no asynchronous operations)
   - Button state is sufficient
   - Error inline is clearer

❌ Success Messages:
   - Not needed (result display shows success)
   - Visual feedback sufficient

❌ Info Popups:
   - Not needed (simple calculator)
   - UI is self-explanatory

❌ Loading Spinners:
   - Not needed (calculations instant)
   - Unnecessary complexity

Keep it simple: Result + Errors + Button states
```

---

## Transitions & Animations

### Animation Principles

```
Philosophy:
  - Subtle, purposeful animations
  - Enhance UX, don't distract
  - Keep performance high
  - Keep code simple

Guidelines:
  - Duration: 150-200ms (fast)
  - Easing: ease-in-out (natural)
  - Avoid: complex animations, delays
  - Purpose: feedback, smoothness
```

### Transition Types

#### 1. Color Transitions

```
Hover State:
  Property: background-color, border-color
  Duration: 200ms
  Easing: ease-in-out

  Example:
    Default: bg-gray-200
    Hover: bg-gray-300
    Transition: all 200ms ease-in-out

  CSS:
    transition-colors duration-200
```

#### 2. Focus Ring Appearance

```
Focus In:
  Property: box-shadow (ring)
  Duration: 150ms
  Easing: ease-in-out

  Default: no ring
  Focus: 2px ring, 2px offset

  CSS:
    focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
    transition-all duration-150
```

#### 3. Error Message Appearance

```
Error In:
  Property: opacity, transform (optional)
  Duration: 150ms
  Easing: ease-in-out

  Hidden: opacity-0, transform translateY(-4px)
  Visible: opacity-100, transform translateY(0)

  CSS:
    opacity transition-opacity duration-150
    Or: transition-all duration-150 (for transform)
```

#### 4. Result Display Appearance

```
Result In:
  Property: opacity
  Duration: 200ms
  Easing: ease-in-out

  Hidden: opacity-0
  Visible: opacity-100

  CSS:
    transition-opacity duration-200
```

#### 5. Button Active State

```
Button Press:
  Property: transform (scale), background-color
  Duration: 100ms (faster for immediate feedback)
  Easing: ease-in

  Normal: scale(1.0)
  Pressed: scale(0.98)

  CSS:
    active:scale-95 transition-transform duration-100
```

### Transition Implementation

```css
/* Global transition classes */
.transition-colors {
  transition-property: background-color, border-color, color;
  transition-duration: 200ms;
  transition-timing-function: ease-in-out;
}

.transition-all {
  transition-property: all;
  transition-duration: 200ms;
  transition-timing-function: ease-in-out;
}

/* Component-specific */
button {
  transition: all 200ms ease-in-out;
}

input:focus {
  transition: all 150ms ease-in-out;
}

.result-display {
  transition: opacity 200ms ease-in-out;
}

.error-message {
  transition: opacity 150ms ease-in-out;
}
```

### Tailwind Transition Classes

```
/* Tailwind provides these utilities */

/* Duration classes */
duration-100      /* 100ms */
duration-150      /* 150ms */
duration-200      /* 200ms */
duration-300      /* 300ms */

/* Transition property */
transition-none    /* none */
transition-all     /* all */
transition-colors  /* colors */
transition-opacity /* opacity */
transition-transform /* transform */

/* Easing (timing-function) */
ease-in
ease-out
ease-in-out       /* Use this for most cases */

/* Ring (focus indicator) */
ring-2             /* 2px ring width */
ring-offset-2      /* 2px offset from element */
focus:ring-2       /* Only when focused */

/* Example button */
<button className="
  transition-colors
  duration-200
  ease-in-out
  hover:bg-gray-300
  active:bg-gray-400
  focus:ring-2 focus:ring-offset-2
">
  Click Me
</button>
```

### Animation Performance

```
Performance Considerations:

✅ GPU-Accelerated Properties:
   - transform (scale, translate, rotate)
   - opacity
   - filter

✅ Smooth on Mobile:
   - 60fps animations
   - No jank or stuttering
   - Efficient: uses GPU

❌ Avoid (CPU-intensive):
   - left, top, width, height (use transform instead)
   - box-shadow (expensive)
   - blur, other filters (use sparingly)

Recommendation:
   - Stick to opacity and transform
   - Keep durations short (150-200ms)
   - Test on mobile devices
   - Monitor performance
```

### Reduced Motion Support

```
Respect user's motion preferences:

@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

Effect:
  - User has enabled "Reduce Motion" in OS settings
  - All transitions/animations become instant
  - No animation, no visual spinning
  - Helps users with vestibular disorders

Implementation:
  - Test with: System Preferences → Accessibility
  - Verify: Animations/transitions become instant
```

---

## Accessibility in Interactions

### Keyboard Accessibility

```
✅ All Functions Keyboard Accessible:
   - Tab to any interactive element
   - Space/Enter to activate
   - Enter to submit form
   - No keyboard traps
   - Focus always visible

✅ Focus Management:
   - Logical focus order (left-to-right, top-to-bottom)
   - After Clear: focus returns to first input
   - Focus indicators: 2px ring, offset
   - Never removed (no outline: none)

✅ Screen Reader Compatibility:
   - Semantic HTML used
   - ARIA labels on buttons
   - aria-pressed on toggles
   - aria-invalid on inputs
   - aria-describedby on errors
```

### Screen Reader Support

```
✅ Input Fields:
   - Label is read: "First Number, edit text"
   - Input type announced: "number input"
   - Error announced: "Please enter a valid number"
   - aria-invalid announced: "invalid"

✅ Buttons:
   - Label read: "Calculate button"
   - State announced: "aria-pressed: true/false"
   - Disabled announced: "button, disabled"

✅ Error Messages:
   - Role="alert" announces immediately
   - Text read in full
   - User knows what's wrong

✅ Result Display:
   - Content read: "equals 50"
   - aria-live="polite" (optional)
   - Announces change without interrupting
```

### Color Accessibility

```
✅ Color Independence:
   - Errors not only indicated by color
   - Error text + border + background
   - Error icon + text (if included)

✅ Contrast Ratios Met:
   - Body text: 4.5:1 minimum
   - Buttons: 4.5:1 minimum
   - All text readable in grayscale

✅ Color Blind Safe:
   - Add/Subtract buttons labeled clearly
   - Not distinguished by color alone
   - Text labels provide clarity

✅ Testing:
   - Use: WebAIM Contrast Checker
   - Use: Color Blindness Simulator
   - Verify: Works in grayscale
```

### Touch Accessibility (Mobile)

```
✅ Touch Target Size:
   - All buttons: 44x44px minimum
   - All inputs: 44x44px minimum
   - Spacing: 8px minimum between targets

✅ Spacing Between Elements:
   - Prevent mis-tapping
   - Easy for large fingers
   - Easy for users with motor difficulties

✅ Font Size:
   - Input: 16px (prevents iOS zoom)
   - Labels: 14px (readable)
   - Buttons: 16px (readable)
   - Error: 12px (still readable)

✅ Input Type:
   - type="number" shows numeric keyboard
   - Easier for number entry
   - Accessible to users with motor difficulties
```

### Focus Management Best Practices

```
✅ Do:
   - Always show focus indicator
   - Use visible ring (2px minimum)
   - Offset from element (2px)
   - Maintain focus on user actions
   - Return focus after operations

✅ Don't:
   - Remove focus indicator (outline: none)
   - Hide focus with low contrast
   - Create focus traps
   - Move focus unexpectedly
   - Use color only to indicate focus

✅ Example (Good):
   <button className="focus:ring-2 focus:ring-primary-500 focus:ring-offset-2">
     Click me
   </button>

❌ Example (Bad):
   <button className="focus:outline-none">
     Click me (no focus indicator!)
   </button>
```

### Testing Accessibility

```
✅ Automated Tools:
   - Chrome DevTools Lighthouse
   - WAVE extension
   - axe DevTools
   - Accessibility Checker

✅ Keyboard Testing:
   - Tab through entire interface
   - Shift+Tab to go backward
   - Enter/Space to activate buttons
   - Verify focus always visible

✅ Screen Reader Testing:
   - NVDA (Windows) or VoiceOver (Mac)
   - Test button labels
   - Test error announcements
   - Test result announcement

✅ Color & Contrast:
   - WebAIM Contrast Checker
   - ColorOracle (color blindness simulator)
   - View in grayscale
   - Verify all text readable

✅ Mobile Testing:
   - Test on actual mobile device
   - Test with voice control (iOS/Android)
   - Test with magnification
   - Test with text enlargement
```

---

## Summary

The calculator application's interaction patterns are designed to be:

1. **Intuitive:** Clear mental model, obvious actions
2. **Responsive:** Immediate feedback on user input
3. **Accessible:** Full keyboard/screen reader support
4. **Performant:** No loading delays, smooth transitions
5. **Forgiving:** Easy error recovery, clear messaging
6. **Simple:** Minimal animations, focused UI

All interactions follow WCAG 2.1 AA standards and work seamlessly across mobile, tablet, and desktop devices.

---

**Version History:**
| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2026-02-17 | Initial interaction pattern specifications |

