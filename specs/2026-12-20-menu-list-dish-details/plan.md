# Plan: Menu list and dish details

## Task group 1 — Add fixed menu data
1. Add six `MenuItem` records in a TypeScript mock data file, with stable IDs, names, categories, integer UZS prices, preparation times in minutes, and local placeholder image paths.
2. Use the six dishes and values listed in the requirements. The explicitly named categories are Main dishes, Starters, Salads, and Drinks.
3. Use a clearly marked local image placeholder for every dish. Do not add downloaded photos or libraries.

## Task group 2 — Build the Menu list
1. Replace the Menu tab's coming-soon content with the menu list.
2. Group dishes under category headings and show each dish's placeholder image, name, and clearly formatted UZS price.
3. Make each dish row open its dish details screen.

## Task group 3 — Build dish details
1. Add a dish details route that receives or looks up the selected menu item by ID.
2. Show a back button, placeholder image, name, UZS price, and preparation time in minutes.
3. Show an “Add to pre-order” button as a placeholder. Pressing it has no effect in this phase.

## Task group 4 — Apply and review styles
1. Follow the existing warm, high-contrast Silk Road styling and use React Native `StyleSheet`.
2. Keep text, including tab labels, at least 18 pt and buttons at least 56 px high.
3. Run `npx tsc --noEmit` and resolve all TypeScript errors.
4. Review the Menu list and dish details in Expo Go and the web app.
