# Phase B validation

## Manual validation
1. Launch the app and tap **Book a table** on Home. Confirm the booking form opens.
2. Confirm the form includes date, time, guest count, name, and phone fields.
3. Submit with missing name and phone and confirm readable inline messages appear.
4. Enter a guest count below 1, above 10, or non-integer and confirm it is rejected with an inline message.
5. Try a date before today and after 30 days from today; confirm both are rejected. Confirm today and the 30th day are accepted.
6. Enter valid details for a date/time with no mock booking and a guest count within a table's capacity. Confirm an available table number is shown.
7. Enter tomorrow at 19:00 with four guests. Confirm the no-table message appears because the 4-, 6-, and 8-seat tables are booked and the remaining tables are too small.
8. Enter tomorrow at 19:00 with two guests. Confirm one of the 2-seat tables can be offered.
9. From the no-table result, change the date or time and check again. Confirm the form retains the other entered details and availability is checked again.
10. Confirm the check does not add a booking to My Bookings or claim that the booking has been confirmed.

## Required project check
- Run `npx tsc --noEmit`; it must pass before the implementation phase is reported complete.

## Design review
- Compare the booking flow and form against `docs/wireframes/03-user-flow.jpg` and `docs/wireframes/01-menu-dish-book-preorder.jpg`.
- Confirm the no-table path follows `docs/uml/sequence-diagram.jpg`.
- Confirm the existing warm palette, high contrast, minimum text size, and button height are respected.
