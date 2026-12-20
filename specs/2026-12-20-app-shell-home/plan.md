# Plan: App shell and home

## Task group 1 — Reset the Expo template
1. Run the project reset script with `npm run reset-project`.
2. Remove the Expo template example screens and code through that script.
3. Confirm the application still starts from the project's supported entry point.

## Task group 2 — Add the guest tab shell
1. Add Expo Router tab navigation for Home, Menu, and My Bookings.
2. Give each tab a clear, readable text label and ensure each route opens from the tab bar. Use text-only tabs because `@expo/vector-icons` is not installed in this project.
3. Keep Menu and My Bookings as simple phase-appropriate destination screens; later menu and booking features are out of scope.

## Task group 3 — Build the Home screen
1. Show the Silk Road Kitchen restaurant name.
2. Show a clearly marked photo placeholder or an available project image used as a placeholder.
3. Show opening hours as daily, 11:00–23:00.
4. Make “View menu” open the Menu tab.
5. Make “Book a table” show “Booking is coming soon.” on Home with a back button. The real booking form is Phase 4.

## Task group 4 — Apply and review base styles
1. Apply a warm Silk Road palette with high contrast using React Native `StyleSheet`.
2. Keep text and text-only tab bar labels at least 18 pt; keep buttons and tab bar items at least 56 px high.
3. Check the screen and tab shell in Expo Go and in the web app.
4. Run `npx tsc --noEmit` and resolve all TypeScript errors before merge.
