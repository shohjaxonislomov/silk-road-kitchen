# Requirements: Menu list and dish details

## Purpose
Implement Phase A (Phases 2+3) of `specs/roadmap.md`: let guests browse the sample menu by category and inspect a dish before pre-ordering becomes available in Phase C.

## Scope
- Add six fixed TypeScript `MenuItem` mock records with IDs, local placeholder image paths, category, integer UZS price, and preparation time in minutes (`prepTimeMin`).
- Display menu items grouped by category on the Menu tab.
- Open a dish details screen when a guest taps a menu item.
- Provide an inert “Add to pre-order” placeholder button.

## Menu data

| Category | Dish | Price | Preparation time |
|---|---|---:|---:|
| Main dishes | Plov | 65,000 UZS | 60 min |
| Main dishes | Lag'mon | 45,000 UZS | 30 min |
| Main dishes | Shorva | 30,000 UZS | 40 min |
| Starters | Somsa | 45,000 UZS | 25 min |
| Salads | Achichuk salat | 20,000 UZS | 10 min |
| Drinks | Choy | 10,000 UZS | 5 min |

The provided dishes name four categories despite describing the set as “3 categories”; use all four named categories so no dish category has to be changed or omitted.

## Images
- No real dish photos are available.
- Each dish uses a clearly marked image placeholder, backed by a local project asset or a simple UI placeholder.
- Do not download images or add a library.

## Menu tab behavior
- The Menu tab shows the list grouped under category headings.
- Each dish entry shows its image placeholder, name, and price in UZS.
- Tapping a dish opens its details screen.

## Dish details behavior
- Show a back button that returns to the menu list.
- Show the selected dish's image placeholder, name, price in UZS, and preparation time in minutes.
- Show an “Add to pre-order” button. It is a placeholder and does nothing until Phase C.

## Accessibility and visual requirements
- Follow the existing warm, high-contrast Silk Road palette and use React Native `StyleSheet`.
- Text must be at least 18 pt, including tab labels.
- Buttons must be at least 56 px high.
- Keep implementation simple enough for a first-year student to read.

## Out of scope
- Adding items to an order or changing quantities.
- Pre-order totals, booking confirmation, kitchen receipt, and cooking time.
- Real dish photography, downloaded images, new libraries, server data, or persistence.

## Context and references
- Mission and MVP boundaries: `specs/mission.md`.
- Framework, mock data, styling, and dependency constraints: `specs/tech-stack.md`.
- Phase acceptance scope: Phase A in `specs/roadmap.md`.
- Menu and user flow visual reference: `docs/wireframes/01-menu-dish-book-preorder.jpg` and `docs/wireframes/03-user-flow.jpg`.
- `MenuItem` model: `specs/tech-stack.md` and `docs/uml/class-diagram.jpg`.
