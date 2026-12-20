# Validation: Menu list and dish details

## Required check
- Run `npx tsc --noEmit`; it must finish with no TypeScript errors.

## Manual checks
Validate the app in Expo Go and the web app launched with `npx expo start` and `w`.

1. Open the Menu tab and confirm dishes are grouped under Main dishes, Starters, Salads, and Drinks.
2. Confirm the list contains Plov (65,000 UZS, 60 min), Lag'mon (45,000 UZS, 30 min), Shorva (30,000 UZS, 40 min), Somsa (45,000 UZS, 25 min), Achichuk salat (20,000 UZS, 10 min), and Choy (10,000 UZS, 5 min).
3. Confirm every dish has a clearly marked image placeholder and no downloaded dish image is used.
4. Confirm each list entry shows its name and clearly readable UZS price.
5. Tap each dish and confirm its details screen shows the matching placeholder, name, price, preparation time in minutes, and a back button.
6. Press the back button and confirm it returns to the Menu list.
7. Press “Add to pre-order” and confirm it does not change the screen or order state.
8. Confirm text and tab labels are at least 18 pt and buttons are at least 56 px high.

## Merge criteria
- The required TypeScript check and all manual checks pass.
- The implementation stays within Phase A and adds no unapproved dependencies.
