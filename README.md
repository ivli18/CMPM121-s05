# Section 5 – Refactoring Code Smells in Practice

# CMPM 121 – S05: Refactoring with Patterns

## Code Smells Identified

1. **Poorly Named Variables and Constants**
   - Single-letter names like `c`, `a`, `b`, and `h` made the code hard to read and understand.
   - No indication of intent or role in the system.

2. **Duplicated Code**
   - The same DOM update logic (updating counter display, document title, and background color) was repeated in all three event listeners.
   - Violates the DRY (Don't Repeat Yourself) principle.

3. **Magic Strings**
   - Button IDs like `"dec"` and `"reset"` were used directly in multiple places, increasing risk of typos and making maintenance harder.

4. **Long Method (Setup Function Responsibility Overload)**
   - The `setup()` function handled DOM creation, element selection, null checks, and event binding — too many responsibilities for one function.

---

## Refactoring Patterns Applied

1. **Rename Variable / Rename Constant**
   - Improved clarity by renaming:
     - `c` → `count`
     - `a`, `b`, `h` → `INCREMENT_BUTTON_ID`, `COUNTER_DISPLAY_ID`, `TITLE`

2. **Extract Function**
   - Created `updateUI()` to encapsulate repeated DOM and document state updates.
   - Centralized rendering logic, making future enhancements (e.g., adding sounds or animations) easier.

3. **Introduce Constants for IDs**
   - Gave meaningful names to DOM element IDs for consistency and maintainability.
   - (Note: For full consistency, `"dec"` and `"reset"` could also be named constants.)

4. **Scope Encapsulation**
   - Defined `updateUI()` inside `setup()` to limit its visibility — a lightweight form of **information hiding**.
   - Helps prevent unintended external dependencies.

---

## Outcome

- Behavior remains identical: counter increments, decrements, resets, and toggles background color.
- Code is now more readable, maintainable, and aligned with SOLID and DRY principles.
- Lays groundwork for more advanced patterns (e.g., observable state) useful in puzzle game logic.
