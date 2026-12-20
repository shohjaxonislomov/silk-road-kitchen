# Validation: App shell and home

## Required check
- Run `npx tsc --noEmit`; it must finish with no TypeScript errors after the Expo template example code has been removed.

## Manual checks
Validate the app in both Expo Go on a phone and the web app launched with `npx expo start` and `w`.

1. The app opens without an error and displays the Home, Menu, and My Bookings tabs.
2. Each tab can be opened from the tab bar and shows a clear destination screen.
3. Home shows “Silk Road Kitchen”, a clearly marked photo placeholder (or clearly marked placeholder project image), and daily hours of 11:00–23:00.
4. Pressing “View menu” opens the Menu tab.
5. Pressing “Book a table” shows “Booking is coming soon.” on Home with a back button; pressing back returns to the normal Home content.
6. Tabs use readable text labels without icons; no new icon dependency is added.
7. Text and tab bar labels are at least 18 pt; buttons and tab bar items are at least 56 px high.
8. Body text and button text each have a contrast ratio of at least 4.5:1 against their background.

## Merge criteria
- All required checks above pass on Expo Go and web.
- The work remains within the Phase 1 scope in `specs/roadmap.md` and adds no unapproved dependencies.
