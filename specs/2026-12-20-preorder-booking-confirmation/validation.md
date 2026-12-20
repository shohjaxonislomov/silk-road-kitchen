# Phase C validation

## Manual validation
1. Launch the app, tap **Book a table** on Home, enter valid booking details, and check a slot with an available table. Confirm the pre-order step opens and retains the chosen booking details and table.
2. Add a dish from the pre-order screen. Confirm it appears with quantity 1 and the correct UZS subtotal and total.
3. Increase and decrease the quantity. Confirm subtotals and total recalculate, and reducing quantity to zero removes the dish.
4. Open a dish detail screen, tap **Add to pre-order**, and confirm the dish is added to the active order. Repeat for the same dish and confirm its quantity increments without a duplicate line.
5. Add two dishes with different preparation times and confirm the receipt's `startCookingTime` uses the longer preparation time.
6. Use a booking at least two hours away and confirm a non-empty pre-order can be confirmed.
7. Use a booking exactly two hours away and confirm pre-ordering is allowed.
8. Use a booking less than two hours away and confirm the pre-order cannot be confirmed, the rule is explained, and a clear action still lets the guest confirm the table booking without dishes.
9. Continue with an empty pre-order and confirm a booking is created without a `preOrderId`, with no receipt or cooking start time.
10. Confirm a non-empty order creates a booking and related pre-order with confirmed status, correct item quantities, IDs, and total.
11. Confirm the confirmation screen shows a booking number, date, time, table number, and guest count. For a pre-order, confirm the local demo receipt shows each dish, quantity, total, and `startCookingTime`.
12. Confirm the booking appears in in-memory app state during the current session and that no payment or remote kitchen handoff is presented.
13. Compare the screens and flow with `docs/wireframes/01-menu-dish-book-preorder.jpg`, `docs/wireframes/03-user-flow.jpg`, and `docs/uml/sequence-diagram.jpg`.

## Required project check
- Run `npx.cmd tsc --noEmit`; it must pass before the implementation phase is reported complete.

## Design review
- Follow the existing warm palette, high contrast, minimum text size, and button height.
- Ensure the blocked-pre-order message and no-pre-order path are clear and usable.
- Ensure the receipt is clearly a local/demo confirmation rather than a live kitchen connection.
