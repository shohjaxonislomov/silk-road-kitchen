import { createContext, ReactNode, useContext, useMemo, useState } from 'react';
import { MenuItem, menuItems } from './menu';
import { Table } from './availability';

export type BookingDetails = { date: string; time: string; guests: number; name: string; phone: string; table: Table };
export type PreOrderLine = { menuItemId: string; quantity: number };
export type PreOrder = { id: string; createdAt: string; total: number; bookingId: string; items: { id: string; menuItemId: string; quantity: number }[]; startCookingTime: string };
export type Booking = { id: string; bookingNumber: string; date: string; time: string; guests: number; status: 'confirmed'; customerId: string; customerName: string; phone: string; tableId: string; tableNumber: number; preOrderId?: string; preOrder?: PreOrder };
type Store = { draft: BookingDetails | null; lines: PreOrderLine[]; bookings: Booking[]; setDraft: (draft: BookingDetails) => void; addItem: (item: MenuItem) => void; changeQuantity: (menuItemId: string, amount: number) => void; clearOrder: () => void; confirm: (withOrder: boolean) => Booking | null };
const BookingContext = createContext<Store | null>(null);
export function BookingProvider({ children }: { children: ReactNode }) {
  const [draft, setDraftState] = useState<BookingDetails | null>(null);
  const [lines, setLines] = useState<PreOrderLine[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const value = useMemo<Store>(() => ({
    draft, lines, bookings,
    setDraft: (next) => { setDraftState(next); setLines([]); },
    addItem: (item) => setLines((current) => current.some((line) => line.menuItemId === item.id) ? current.map((line) => line.menuItemId === item.id ? { ...line, quantity: line.quantity + 1 } : line) : [...current, { menuItemId: item.id, quantity: 1 }]),
    changeQuantity: (menuItemId, amount) => setLines((current) => current.map((line) => line.menuItemId === menuItemId ? { ...line, quantity: line.quantity + amount } : line).filter((line) => line.quantity > 0)),
    clearOrder: () => setLines([]),
    confirm: (withOrder) => {
      if (!draft) return null;
      const bookingId = `booking-${Date.now()}`;
      const bookingNumber = `SRK-${String(Date.now()).slice(-6)}`;
      const selectedLines = withOrder ? lines : [];
      let preOrder: PreOrder | undefined;
      if (selectedLines.length) {
        const total = selectedLines.reduce((sum, line) => {
          const item = menuItems.find((dish) => dish.id === line.menuItemId);
          return sum + (item?.priceUzs ?? 0) * line.quantity;
        }, 0);
        const longestPrep = Math.max(...selectedLines.map((line) => menuItems.find((dish) => dish.id === line.menuItemId)?.prepTimeMin ?? 0));
        const bookingDate = new Date(`${draft.date}T${draft.time}:00`);
        bookingDate.setMinutes(bookingDate.getMinutes() - longestPrep);
        const pad = (value: number) => String(value).padStart(2, '0');
        const startCookingTime = `${bookingDate.getFullYear()}-${pad(bookingDate.getMonth() + 1)}-${pad(bookingDate.getDate())} ${pad(bookingDate.getHours())}:${pad(bookingDate.getMinutes())}`;
        preOrder = { id: `preorder-${Date.now()}`, createdAt: new Date().toISOString(), total, bookingId, items: selectedLines.map((line, index) => ({ id: `${bookingId}-item-${index + 1}`, ...line })), startCookingTime };
      }
      const booking: Booking = { id: bookingId, bookingNumber, date: draft.date, time: draft.time, guests: draft.guests, status: 'confirmed', customerId: `customer-${Date.now()}`, customerName: draft.name, phone: draft.phone, tableId: draft.table.id, tableNumber: draft.table.number, ...(preOrder ? { preOrderId: preOrder.id, preOrder } : {}) };
      setBookings((current) => [...current, booking]);
      if (!withOrder) setLines([]);
      return booking;
    },
  }), [draft, lines, bookings]);
  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
export function useBookingStore() { const store = useContext(BookingContext); if (!store) throw new Error('BookingProvider is missing'); return store; }
