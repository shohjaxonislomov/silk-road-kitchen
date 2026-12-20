import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function BookingsScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.message}>Your bookings will appear here.</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF8EC' },
  content: { flex: 1, width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingTop: 40 },
  title: { color: '#2C2118', fontSize: 32, fontWeight: '800' },
  message: { color: '#594638', fontSize: 18, marginTop: 16 },
});
