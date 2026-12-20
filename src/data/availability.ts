export type Table = { id: string; number: number; seats: number };
export type ExistingBooking = { date: string; time: string; tableId: string };

export const tables: Table[] = [
  { id: 'table-1', number: 1, seats: 2 },
  { id: 'table-2', number: 2, seats: 2 },
  { id: 'table-3', number: 3, seats: 4 },
  { id: 'table-4', number: 4, seats: 4 },
  { id: 'table-5', number: 5, seats: 6 },
  { id: 'table-6', number: 6, seats: 8 },
];

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const tomorrow = new Date();
tomorrow.setDate(tomorrow.getDate() + 1);
const tomorrowDate = localDateString(tomorrow);

export const existingBookings: ExistingBooking[] = [
  { date: tomorrowDate, time: '19:00', tableId: 'table-3' },
  { date: tomorrowDate, time: '19:00', tableId: 'table-5' },
  { date: tomorrowDate, time: '19:00', tableId: 'table-6' },
];

export function findAvailableTable(date: string, time: string, guests: number, currentBookings: ExistingBooking[] = []): Table | undefined {
  const bookedTableIds = existingBookings
    .filter((booking) => booking.date === date && booking.time === time)
    .map((booking) => booking.tableId);
  currentBookings.filter((booking) => booking.date === date && booking.time === time).forEach((booking) => bookedTableIds.push(booking.tableId));

  return tables.find((table) => table.seats >= guests && !bookedTableIds.includes(table.id));
}
