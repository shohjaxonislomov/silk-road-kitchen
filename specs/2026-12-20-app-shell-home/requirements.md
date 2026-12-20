# Requirements: App shell and home

## Purpose
Create the first guest-facing app shell and home screen described in Phase 1 of `specs/roadmap.md`. This is the first small slice of the Silk Road Kitchen guest flow.

## Scope
- Reset the Expo starter example using the existing `npm run reset-project` script.
- Add three Expo Router tabs: Home, Menu, and My Bookings.
- Build the Home screen with the restaurant name, photo placeholder, opening hours, and two primary actions.
- Apply the project's warm, high-contrast base styling.

## Home content and decisions
- Restaurant name: **Silk Road Kitchen**.
- Photo: no real restaurant photo is available. Use a clearly marked image placeholder or an available project asset clearly identified as a placeholder.
- Opening hours: **Daily, 11:00–23:00**, from the lab brief.
- Primary actions: **Book a table** and **View menu**.
- “View menu” opens the Menu tab.
- “Book a table” shows the exact message “Booking is coming soon.” on the Home screen with a back button. The real booking form belongs to Phase 4.
- Use readable text-only tab labels. The project does not currently include `@expo/vector-icons`, so do not add an icon dependency for Phase 1.

## Accessibility and visual requirements
- Use a warm Silk Road palette and high contrast.
- Body and interface text must be at least 18 pt.
- Buttons must be at least 56 px high.
- Keep the implementation readable for a first-year student and use React Native `StyleSheet`.

## Out of scope
- Functional table booking, availability checks, guest details, and booking confirmation.
- Menu data, dish details, pre-order flows, and booking history.
- Backend services, persistence, authentication, and new third-party libraries.

## Context and references
- Mission and MVP boundaries: `specs/mission.md`.
- Framework, navigation, styling, and dependency constraints: `specs/tech-stack.md`.
- Phase acceptance scope: Phase 1 in `specs/roadmap.md`.
- Guest navigation flow and visual references: `docs/wireframes/03-user-flow.jpg` and the wireframes in `docs/wireframes/`.
- The class and sequence diagrams describe later booking behavior; this phase does not implement it.
