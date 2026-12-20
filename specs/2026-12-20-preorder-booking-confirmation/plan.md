# Phase C plan: Pre-order and booking confirmation

## Goal
After a table is found, let a guest optionally choose dishes before creating an in-memory booking, then show a booking confirmation and local demo kitchen receipt.

## Scope
- Continue from the available-table result into a pre-order step.
- Let the guest add menu dishes, increase or decrease their quantities, and see each dish's subtotal and the total in UZS.
- Make **Add to pre-order** on the dish details screen add that dish to the current pre-order and return to the pre-order step.
- Allow the guest to continue with no dishes.
- Block pre-order confirmation when fewer than two hours remain before the booking; explain the rule and let the guest skip the pre-order and still confirm the booking.
- Create a confirmed booking and, when it has items, a related pre-order in in-memory state.
- Calculate `startCookingTime` by subtracting the longest selected dish preparation time from the booking date and time.
- Show a confirmation number, booking date and time, table, guest count, and local demo kitchen receipt with each dish, quantity, and `startCookingTime` when there is a pre-order.

## Out of scope
- Payment, persistence after the app closes, server calls, kitchen screen, live kitchen integration, notifications, and new libraries.
- Booking cancellation or editing after confirmation.

## Implementation approach
1. Review the current booking availability route, menu data, dish detail route, and app navigation so the flow uses the existing structures.
2. Add a pre-order state and screen reached after an available table is found, preserving booking form and selected table details.
3. Connect the dish detail **Add to pre-order** button to the current pre-order, merging repeated dishes by menu item and returning to the pre-order screen.
4. Implement quantity controls, item subtotals, and the total using integer UZS prices; remove an item when its quantity reaches zero.
5. Validate the two-hour rule against the booking's local date and time. At exactly two hours, pre-ordering is allowed; below two hours, allow booking confirmation only after the guest proceeds without a pre-order.
6. On confirmation, create the booking and optional pre-order with related IDs and confirmed status, calculate `startCookingTime`, and show the confirmation details and local receipt.
7. Keep created bookings in the app's in-memory booking collection until the app closes.
8. Run `npx.cmd tsc --noEmit`.

## Design references
Follow `docs/wireframes/03-user-flow.jpg` and `docs/wireframes/01-menu-dish-book-preorder.jpg` for the pre-order and confirmation flow. Follow `docs/uml/sequence-diagram.jpg` for availability, booking, and optional pre-order creation, and `docs/uml/class-diagram.jpg` for record relationships. Use the warm, high-contrast styles and minimum text/button sizes in `specs/tech-stack.md`.

## Completion criteria
An available table leads to an optional pre-order step. Guests can add dishes from the list or dish details, adjust quantities, and see correct UZS subtotals and total. Guests can confirm a booking without dishes. Pre-orders are blocked below the two-hour cutoff while booking remains possible. Confirmation displays the booking number, date, time, table, guests, and, when present, dish quantities and `startCookingTime` in a local demo receipt. Bookings remain available in memory until app close. `npx.cmd tsc --noEmit` passes.
