# Roadmap

Each phase is one small, reviewable slice. Work on one phase at a time, on its
own git branch. Create the phase's `specs/YYYY-MM-DD-feature-name/` folder with
`plan.md`, `requirements.md`, and `validation.md`, and get those three files
approved before coding that feature. The checks for each phase include
`npx tsc --noEmit`.

The sequence follows the guest flow in `docs/wireframes/03-user-flow.jpg` and
the calls in `docs/uml/sequence-diagram.jpg`. The data follows the classes and
relationships in `docs/uml/class-diagram.jpg`.

## Phase 1 — App shell and home
- [ ] Remove the Expo template example code using the project's reset script.
- [ ] Add tab navigation for Home, Menu, and My Bookings.
- [ ] Build the home screen from `docs/wireframes/`: restaurant name and photo,
      opening hours, and **Book a table** and **View menu** buttons.
- [ ] Apply the warm, high-contrast base styles and minimum text/button sizes.

## Phase 2 — Menu list
- [ ] Add fixed TypeScript `MenuItem` mock data with IDs, local image paths,
      category, UZS price, and preparation time in minutes (`prepTimeMin`).
- [ ] Show menu items grouped by category with photo, name, and clear UZS price.
- [ ] Make each menu item open its details screen.

## Phase 3 — Dish details
- [ ] Show the selected dish photo, name, price, and preparation time in minutes.
- [ ] Add an **Add to pre-order** button placeholder; the action remains a
      placeholder until Phase 6.

## Phase 4 — Booking details form
- [ ] Add a booking form for date, time, guest count, name, and phone.
- [ ] Limit selectable dates to today through the next 30 days and guest count
      to 1–10.
- [ ] Validate required fields and show readable inline messages.

## Phase 5 — Table availability
- [ ] Add mock `Table` records with IDs, numbers, and seat counts.
- [ ] Check tables for the chosen date and time, including existing in-memory
      bookings; only offer a table with enough seats.
- [ ] Show an available time/table when found.
- [ ] If no table is available, explain that and let the guest choose another
      date or time, following the sequence diagram's alternate path.

## Phase 6 — Pre-order builder
- [ ] Let the guest add menu items and adjust quantities.
- [ ] Show each dish, quantity, subtotal, and the total in UZS.
- [ ] Permit a booking without a pre-order.
- [ ] Block pre-order confirmation when the booking is less than two hours
      away, explain the rule, and let the guest continue with the table booking.

## Phase 7 — Confirm booking and pre-order
- [ ] On confirmation, create the `Booking` and optional `PreOrder` with their
      related IDs and confirmed status.
- [ ] Have `PreOrder` compute `startCookingTime` as the booking time minus the
      longest preparation time in minutes among its dishes, and show it in the
      demo kitchen receipt.
- [ ] Return and display a booking confirmation number.
- [ ] Show a local/demo kitchen receipt confirmation containing each dish and
      quantity; do not add a kitchen screen or remote integration.
- [ ] Keep bookings in memory until the app closes.

## Phase 8 — My Bookings
- [ ] List the current in-memory bookings with date, time, table, and guest
      count, following `docs/wireframes/02-confirmed-my-bookings.jpg`.
- [ ] Show the booking number and pre-order summary when present.
- [ ] Show a clear empty state when there are no bookings.

## Later (not planned yet)
- Online payment, reviews, loyalty points, accounts/sign-in, notifications,
  booking cancellation, persistent local storage, and live kitchen integration.
