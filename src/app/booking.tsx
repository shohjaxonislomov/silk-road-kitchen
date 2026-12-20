import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { findAvailableTable, Table } from '../data/availability';
import { useBookingStore } from '../data/bookingStore';

const colors = { cream: '#FFF8EC', paper: '#FFFFFF', ink: '#2C2118', muted: '#594638', rust: '#963D20', rustDark: '#702B16', gold: '#D49A37' };
type Errors = Partial<Record<'date' | 'time' | 'guests' | 'name' | 'phone', string>>;

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export default function BookingScreen() {
  const router = useRouter();
  const store = useBookingStore();
  const [date, setDate] = useState(localDateString(new Date()));
  const [time, setTime] = useState('19:00');
  const [guests, setGuests] = useState('2');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [result, setResult] = useState<Table | null | undefined>(undefined);

  function checkAvailability() {
    const nextErrors: Errors = {};
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const lastDay = new Date(today);
    lastDay.setDate(lastDay.getDate() + 30);
    const chosenDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00`) : new Date(NaN);
    if (Number.isNaN(chosenDate.getTime()) || localDateString(chosenDate) !== date || chosenDate < today || chosenDate > lastDay) {
      nextErrors.date = 'Enter a date from today through 30 days from today (YYYY-MM-DD).';
    }
    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) nextErrors.time = 'Enter a valid time in 24-hour format (HH:MM).';
    const guestCount = Number(guests);
    if (!/^\d+$/.test(guests) || !Number.isInteger(guestCount) || guestCount < 1 || guestCount > 10) {
      nextErrors.guests = 'Enter a whole number from 1 to 10.';
    }
    if (!name.trim()) nextErrors.name = 'Enter your name.';
    if (!phone.trim()) nextErrors.phone = 'Enter your phone number.';
    setErrors(nextErrors);
    setResult(undefined);
    if (Object.keys(nextErrors).length === 0) setResult(findAvailableTable(date, time, guestCount, store.bookings.map((booking) => ({ date: booking.date, time: booking.time, tableId: booking.tableId }))) ?? null);
  }

  function field(label: string, value: string, onChangeText: (value: string) => void, placeholder: string, error?: string, keyboardType: 'default' | 'phone-pad' | 'numeric' = 'default') {
    return (
      <View style={styles.field}>
        <Text style={styles.label}>{label}</Text>
        <TextInput accessibilityLabel={label} value={value} onChangeText={onChangeText} placeholder={placeholder} placeholderTextColor="#756557" keyboardType={keyboardType} style={styles.input} />
        {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text accessibilityRole="header" style={styles.title}>Book a table</Text>
        <Text style={styles.intro}>Choose your visit details and check for a suitable table.</Text>
        {field('Date', date, (value) => { setDate(value); setResult(undefined); }, 'YYYY-MM-DD', errors.date)}
        {field('Time', time, (value) => { setTime(value); setResult(undefined); }, 'HH:MM', errors.time)}
        {field('Guests', guests, (value) => { setGuests(value); setResult(undefined); }, '1–10', errors.guests, 'numeric')}
        {field('Name', name, setName, 'Your name', errors.name)}
        {field('Phone', phone, setPhone, 'Your phone number', errors.phone, 'phone-pad')}
        <Pressable accessibilityRole="button" onPress={checkAvailability} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
          <Text style={styles.buttonText}>Check availability</Text>
        </Pressable>
        {result ? (
          <View accessibilityLiveRegion="polite" style={styles.resultCard}>
            <Text style={styles.resultTitle}>Table available</Text>
            <Text style={styles.resultText}>Table {result.number} can seat your party at {time} on {date}.</Text>
            <Text style={styles.note}>This is an availability check only. Your table is not booked yet.</Text>
            <Pressable accessibilityRole="button" onPress={() => { store.setDraft({ date, time, guests: Number(guests), name: name.trim(), phone: phone.trim(), table: result }); router.push('/preorder' as never); }} style={({ pressed }) => [styles.button, pressed && styles.pressed]}>
              <Text style={styles.buttonText}>Continue to pre-order</Text>
            </Pressable>
          </View>
        ) : result === null ? (
          <View accessibilityLiveRegion="polite" style={styles.resultCard}>
            <Text style={styles.resultTitle}>No table available</Text>
            <Text style={styles.resultText}>No suitable table is free at this date and time. Change the date or time above and check again.</Text>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingBottom: 36 },
  title: { color: colors.ink, fontSize: 32, fontWeight: '800' },
  intro: { color: colors.muted, fontSize: 18, lineHeight: 27, marginTop: 8, marginBottom: 12 },
  field: { marginTop: 12 },
  label: { color: colors.ink, fontSize: 18, fontWeight: '700', marginBottom: 6 },
  input: { minHeight: 56, borderWidth: 1, borderColor: '#A98B6D', borderRadius: 12, backgroundColor: colors.paper, paddingHorizontal: 14, color: colors.ink, fontSize: 18 },
  error: { color: colors.rustDark, fontSize: 18, marginTop: 5 },
  button: { minHeight: 60, borderRadius: 14, backgroundColor: colors.rust, justifyContent: 'center', alignItems: 'center', marginTop: 20 },
  buttonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  resultCard: { backgroundColor: colors.paper, borderRadius: 16, padding: 18, marginTop: 20, borderLeftWidth: 5, borderLeftColor: colors.gold },
  resultTitle: { color: colors.rustDark, fontSize: 22, fontWeight: '800' },
  resultText: { color: colors.ink, fontSize: 18, lineHeight: 27, marginTop: 8 },
  note: { color: colors.muted, fontSize: 18, lineHeight: 26, marginTop: 12 },
  pressed: { opacity: 0.82 },
});
