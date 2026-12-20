# Phase B requirements: Booking form and table availability

## User stories
- As a guest, I can open the booking form from Home so I can check a table for my visit.
- As a guest, I can provide a date, time, party size, name, and phone number.
- As a guest, I can see whether a suitable table is available and change my requested date or time if none is available.

## Functional requirements
1. Tapping **Book a table** on Home opens the booking form screen.
2. The form has fields for date, time, guest count, name, and phone.
3. The date must be from today through 30 days from today, inclusive. Dates outside that range are rejected with a readable inline message.
4. Guest count must be an integer from 1 through 10, inclusive.
5. Name and phone are required. Empty required values and invalid date, time, or guest count values show readable inline messages.
6. The mock table data contains exactly six tables, with seat capacities 2, 2, 4, 4, 6, and 8. Each table has a stable ID and table number.
7. Availability is checked only for the exact requested date and time. A table is eligible only when its capacity is at least the guest count and it has no existing booking for that same date and time.
8. Seed existing mock bookings for tomorrow at 19:00 against the 4-, 6-, and 8-seat tables. Therefore a party of 4–10 at tomorrow 19:00 has no available table. A party of 1–2 can still match one of the 2-seat tables at that slot.
9. When a table is available, show the result and its table number. The guest can return to the form and change their selection.
10. When no table is available, explain that no suitable table is free at the selected time and let the guest change the date or time and check again.
11. Checking availability does not create or save a booking. Booking creation and confirmation belong to Phase C.
12. Use the existing Expo and React Native dependencies and the project's `StyleSheet` conventions. Do not add a library.
13. Keep text at least 18 pt and interactive buttons at least 56 px high, consistent with the tech stack.

## Data and behavior notes
- Dates and times use the project's ISO date and time string conventions.
- “Tomorrow” in the seeded example is relative to the device's current local date; the fixture should stay demonstrable as dates advance, while remaining within the 30-day range.
- The availability check uses the entered party size and considers all six tables.
- No result ordering is required beyond consistently showing one eligible table.
