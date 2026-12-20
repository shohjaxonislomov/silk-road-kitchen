# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early and make data shapes clear. |
| Framework | React Native with **Expo** | One codebase for Android and iPhone. |
| Navigation | Expo Router (file-based, tabs) | File-based routes keep the screens easy to find. |
| Data | Mock data in TypeScript files, no server yet | Menu items and tables are fixed sample data in the app. Table availability is calculated from mock tables and in-memory bookings. |
| Saving bookings | In-memory state until the app closes | Keeps the first version simple and avoids a new dependency. AsyncStorage can be considered in a later, separately planned phase. |
| Styling | React Native `StyleSheet` | A warm Silk Road palette, high contrast, clear UZS prices, text at least 18 pt, and buttons at least 56 px high support older guests. |

## Data model

The model follows `docs/uml/class-diagram.jpg`. Every record has an `id` for
app-level identification. Date and time values can be represented as ISO date
and time strings in TypeScript; prices are integer UZS amounts.

- **Customer**: `id`, `name`, `phone`. One customer can make zero or more
  bookings.
- **Booking**: `id`, `date`, `time`, `guests`, `status`, `customerId`,
  `tableId`, and optional `preOrderId`. A booking belongs to one customer and
  reserves one table. Status uses a `BookingStatus` type. The first version
  confirms bookings; cancellation is out of scope.
- **Table**: `id`, `number`, `seats`. Its availability check takes a date and
  time and returns a boolean. Guest count must fit the table's seats.
- **PreOrder**: `id`, `createdAt`, `total`, `bookingId`, and `items`. A booking
  can have zero or one pre-order. `total` is the sum of item subtotals.
- **OrderItem**: `id`, `quantity`, `menuItemId`. Each order item refers to one
  menu item; its subtotal is quantity multiplied by that item's price.
- **MenuItem**: `id`, `name`, `category`, `priceUzs`, `prepTimeMin`,
  `imagePath`. Images use local asset paths. `prepTimeMin` is the preparation
  time in minutes and supports the dish detail view and preparation planning.

The sequence diagram's `BookingService` is application logic, not a stored
record: it checks mock table availability, creates the booking and optional
pre-order, and returns a confirmation number. Kitchen handoff is represented
by a local/demo confirmation only; no server or kitchen screen is included.

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app, or press `w` to
  open the app in a web browser.

## What we are not using
- No backend server or database in the first version.
- No AsyncStorage or other persistence library in the first version.
- No online payments, authentication, push notifications, or live kitchen
  integration.
- No additional third-party libraries unless they are approved and added to
  this stack first.
