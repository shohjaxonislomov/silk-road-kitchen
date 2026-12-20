# Phase B plan: Booking form and table availability

## Goal
Let a guest start a table booking from Home, enter booking details, and learn whether a mock table can accommodate the party at the requested date and time.

## Scope
- Add a booking form screen opened by Home's **Book a table** button.
- Collect date, time, guest count, name, and phone.
- Limit dates to today through the next 30 days and guest count to 1–10.
- Validate required fields and display readable inline errors.
- Add six mock tables with capacities 2, 2, 4, 4, 6, and 8.
- Check capacity and existing in-memory bookings for the exact requested date and time.
- Show the selected available table when found.
- Show a no-table message and allow the guest to change date or time when none is available.
- Seed mock existing bookings so tomorrow at 19:00 has the 4-, 6-, and 8-seat tables taken. A party of four or more at that slot must reach the no-table path; parties of two may still use a 2-seat table.

## Out of scope
- Creating or saving a guest booking. That is Phase C.
- Pre-orders, payment, accounts, persistence, server integration, and new libraries.

## Implementation approach
1. Review the existing Expo Router routes and home button to follow the current app structure and styles.
2. Add a booking form route and connect the Home button to it.
3. Add typed mock table and existing-booking data using the project's existing TypeScript data patterns.
4. Implement a small availability check that filters tables by seat capacity and rejects a table already booked at the exact same date and time.
5. Add form validation and the available/no-table result states, preserving entered values when the guest edits the date or time.
6. Run `npx tsc --noEmit`.

## Design references
Follow `docs/wireframes/03-user-flow.jpg`, the booking form in `docs/wireframes/01-menu-dish-book-preorder.jpg`, and the table availability path in `docs/uml/sequence-diagram.jpg`. Follow the warm, high-contrast styles and minimum text/button sizes in `specs/tech-stack.md`.

## Completion criteria
The booking form is reachable from Home; valid requests show an available table or a clear no-table state; tomorrow at 19:00 for four or more guests demonstrates the no-table case; invalid input shows inline messages; `npx tsc --noEmit` passes.
