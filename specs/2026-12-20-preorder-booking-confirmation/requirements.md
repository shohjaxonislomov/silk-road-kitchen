# Phase C requirements: Pre-order and booking confirmation

## User stories
- As a guest with an available table, I can choose dishes before confirming so the kitchen can plan preparation.
- As a guest, I can adjust dish quantities and see the UZS cost before confirming.
- As a guest, I can confirm my table booking without a pre-order.
- As a guest, I can see my booking details and a local demo kitchen receipt after confirmation.

## Functional requirements
1. After the availability flow finds a suitable table, continue to a pre-order step carrying the booking date, time, guest count, customer details, and selected table.
2. The pre-order step shows menu dishes. A guest can add dishes and adjust each quantity with plus/minus controls. Quantity is a positive whole number for included dishes; reducing to zero removes the dish.
3. A dish appears at most once in the pre-order. Adding the same menu item again increases its quantity rather than creating a duplicate line.
4. Each line shows the dish name, quantity, and subtotal (`quantity × priceUzs`). Show the total as the sum of line subtotals, formatted in UZS.
5. The dish details **Add to pre-order** button adds the current dish to the active pre-order, increments its quantity if already present, and returns to the pre-order step with the updated order.
6. The guest can proceed to booking confirmation with an empty pre-order. In that case create only a booking; its optional `preOrderId` is absent.
7. Pre-order confirmation is allowed when the booking is at least two hours away. When less than two hours remain, prevent confirming the pre-order, explain that a pre-order needs at least two hours, and provide a path to confirm the table booking without dishes.
8. The two-hour comparison uses the booking's local date and time. Exactly two hours before the booking is allowed; any shorter interval is blocked. Past booking times are treated as less than two hours away.
9. On confirmation, create a `Booking` with a unique app-level ID, date, time, guests, customer ID, table ID, and confirmed status. Store it in in-memory state until the app closes.
10. When the order contains dishes, create one related `PreOrder` with its own ID, creation time, booking ID, items, and total. Each item has an ID, menu item ID, and quantity. Set the booking's `preOrderId` to this pre-order's ID.
11. Compute `startCookingTime` for a non-empty pre-order by subtracting the greatest `prepTimeMin` among its dishes from the booking date and time. Use date-aware arithmetic so a result before midnight is shown on the prior date. Do not calculate a cooking start time for a booking with no pre-order.
12. Show a confirmation screen with a booking number, date, time, table number, and guest count. A booking with a pre-order also shows a local/demo kitchen receipt containing every dish and quantity, the order total in UZS, and `startCookingTime`.
13. The receipt is local demo content only; do not send data to a kitchen service or add a kitchen screen.
14. Use the existing Expo and React Native dependencies and the project's `StyleSheet` conventions. Do not add a library.
15. Keep text at least 18 pt and interactive buttons at least 56 px high, consistent with `specs/tech-stack.md`.

## Data and behavior notes
- Use the existing TypeScript menu item data and integer UZS prices.
- Keep booking and pre-order IDs stable within the in-memory app session and connect records using the relationships in `specs/tech-stack.md` and `docs/uml/class-diagram.jpg`.
- Format date/time consistently with the booking form and use the device's local date/time for the two-hour comparison.
- The booking number is the user-facing confirmation identifier returned by the booking flow; it need not expose an internal record ID.
- A no-pre-order confirmation still creates and displays a normal booking confirmation, with no kitchen receipt or cooking start time.
