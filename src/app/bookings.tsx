import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useBookingStore } from '../data/bookingStore';
import { formatPrice, menuItems } from '../data/menu';

export default function BookingsScreen() {
  const { bookings } = useBookingStore();
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>My Bookings</Text>
        {bookings.length === 0 ? <Text style={styles.message}>You have no bookings yet.</Text> : [...bookings].reverse().map((booking) => <View key={booking.id} style={styles.card}>
          <Text style={styles.bookingNumber}>{booking.bookingNumber}</Text>
          <Text style={styles.message}>{booking.date} at {booking.time}</Text>
          <Text style={styles.message}>Table {booking.tableNumber} · {booking.guests} guests</Text>
          {booking.preOrder ? <View style={styles.order}><Text style={styles.orderTitle}>Pre-order</Text>{booking.preOrder.items.map((line) => <Text key={line.id} style={styles.message}>{menuItems.find((item) => item.id === line.menuItemId)?.name ?? 'Dish'} × {line.quantity}</Text>)}<Text style={styles.message}>Total: {formatPrice(booking.preOrder.total)}</Text><Text style={styles.message}>Start cooking: {booking.preOrder.startCookingTime}</Text></View> : null}
        </View>)}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF8EC' },
  content: { flex: 1, width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingTop: 40 },
  title: { color: '#2C2118', fontSize: 32, fontWeight: '800' },
  message: { color: '#594638', fontSize: 18, marginTop: 16 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16, borderLeftWidth: 5, borderLeftColor: '#D49A37' },
  bookingNumber: { color: '#702B16', fontSize: 22, fontWeight: '800' },
  order: { marginTop: 12, paddingTop: 10, borderTopWidth: 1, borderTopColor: '#E4D4BC' },
  orderTitle: { color: '#702B16', fontSize: 19, fontWeight: '700' },
});
