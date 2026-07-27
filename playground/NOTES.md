# NOTES

## Modal

My implementation handles open/close state, Escape key dismissal, and focus return to the trigger element after closing. However, it lacks a complete focus trap mechanism that keeps Tab cycling strictly inside the dialog for all edge cases. Shadcn/ui's Dialog component uses a `FocusScope` utility that recursively manages focus containment, automatically returning focus to the trigger element after unmount and preventing focus from escaping the dialog boundary even with nested interactive elements.

## Tabs

My Tabs component supports mouse clicks and arrow key navigation (Left, Right, Home, End) with proper `role="tablist"`, `role="tab"`, and `role="tabpanel"` attributes. Shadcn/ui's Tabs additionally manages active state automatically, generates stable IDs and ARIA relationships (`aria-controls`, `aria-labelledby`) between tabs and panels, supports vertical orientation, and provides a controlled `value`/`onValueChange` API that makes the component fully reusable in forms and external state management.

## Accessibility

I manually added ARIA roles (`dialog`, `tablist`, `tab`, `tabpanel`) and attributes (`aria-modal`, `aria-labelledby`, `aria-controls`, `aria-expanded`). Shadcn/ui consistently generates stable IDs internally so that every ARIA relationship is automatically wired without the developer needing to track or assign IDs manually. It also handles `aria-expanded` and `aria-controls` composition across nested patterns.

## Type Safety

My props use clean interfaces like `ModalProps` with `open: boolean` and `onClose: () => void`, avoiding `any` entirely. Shadcn/ui exposes more reusable and extensible component APIs with generics, polymorphic `asChild` patterns, and compound component patterns that allow deeper customization while maintaining full type inference.
