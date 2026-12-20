import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice, menuItems } from '../data/menu';
import { useBookingStore } from '../data/bookingStore';

export default function ConfirmationScreen() {
  const router = useRouter();
  const { bookingId } = useLocalSearchParams<{ bookingId: string }>();
  const { bookings } = useBookingStore();
  const booking = bookings.find((item) => item.id === bookingId);
  if (!booking) return <SafeAreaView style={styles.safe}><View style={styles.content}><Text style={styles.title}>Booking not found</Text><Pressable style={styles.button} onPress={() => router.replace('/booking')}><Text style={styles.buttonText}>Book a table</Text></Pressable></View></SafeAreaView>;
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.content}>
    <Text accessibilityRole="header" style={styles.title}>Booking confirmed</Text>
    <View style={styles.card}><Text style={styles.number}>{booking.bookingNumber}</Text><Text style={styles.text}>{booking.date} at {booking.time}</Text><Text style={styles.text}>Table {booking.tableNumber} · {booking.guests} guests</Text></View>
    {booking.preOrder ? <View style={styles.receipt}><Text style={styles.receiptTitle}>Demo kitchen receipt</Text><Text style={styles.text}>This is a local confirmation for kitchen planning.</Text>{booking.preOrder.items.map((line) => { const dish = menuItems.find((item) => item.id === line.menuItemId); return <Text key={line.id} style={styles.text}>{dish?.name ?? 'Dish'} × {line.quantity}</Text>; })}<Text style={styles.total}>Total: {formatPrice(booking.preOrder.total)}</Text><Text style={styles.text}>Start cooking: {booking.preOrder.startCookingTime}</Text></View> : <View style={styles.card}><Text style={styles.text}>No pre-order was added.</Text></View>}
    <Pressable accessibilityRole="button" style={styles.button} onPress={() => router.navigate('/bookings')}><Text style={styles.buttonText}>View my bookings</Text></Pressable>
  </ScrollView></SafeAreaView>;
}

const styles = StyleSheet.create({ safe: { flex: 1, backgroundColor: '#FFF8EC' }, content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingBottom: 36 }, title: { color: '#2C2118', fontSize: 32, fontWeight: '800' }, card: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 18, borderLeftWidth: 5, borderLeftColor: '#D49A37' }, number: { color: '#702B16', fontSize: 24, fontWeight: '800', marginBottom: 8 }, text: { color: '#2C2118', fontSize: 18, lineHeight: 28, marginTop: 4 }, receipt: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 16, borderWidth: 2, borderColor: '#D49A37' }, receiptTitle: { color: '#702B16', fontSize: 23, fontWeight: '800', marginBottom: 6 }, total: { color: '#702B16', fontSize: 20, fontWeight: '800', marginTop: 10 }, button: { minHeight: 60, borderRadius: 14, backgroundColor: '#963D20', justifyContent: 'center', alignItems: 'center', padding: 12, marginTop: 20 }, buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' } });
