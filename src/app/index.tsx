import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const colors = {
  cream: '#FFF8EC',
  paper: '#FFFFFF',
  ink: '#2C2118',
  muted: '#594638',
  rust: '#963D20',
  rustDark: '#702B16',
  gold: '#D49A37',
  paleGold: '#F2D9A5',
};

export default function HomeScreen() {
  const router = useRouter();
  const [showBookingPlaceholder, setShowBookingPlaceholder] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        {showBookingPlaceholder ? (
          <>
            <Pressable
              accessibilityRole="button"
              onPress={() => setShowBookingPlaceholder(false)}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
              <Text style={styles.secondaryButtonText}>Back</Text>
            </Pressable>
            <Text accessibilityRole="header" style={styles.bookingMessage}>Booking is coming soon.</Text>
          </>
        ) : (
          <>
        <Text style={styles.eyebrow}>WELCOME</Text>
        <Text style={styles.title}>Silk Road{ '\n' }Kitchen</Text>
        <Text style={styles.intro}>A warm table, rich traditions, and good food shared together.</Text>

        <View accessibilityLabel="Restaurant photo placeholder" style={styles.photo}>
          <View style={styles.sun} />
          <View style={styles.archOuter}>
            <View style={styles.archInner} />
          </View>
          <View style={styles.photoCaption}>
            <Text style={styles.photoCaptionText}>RESTAURANT PHOTO PLACEHOLDER</Text>
          </View>
        </View>

        <View style={styles.hoursCard}>
          <Text style={styles.hoursLabel}>OPENING HOURS</Text>
          <Text style={styles.hours}>Daily, 11:00–23:00</Text>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => setShowBookingPlaceholder(true)}
          style={({ pressed }) => [styles.primaryButton, pressed && styles.pressed]}>
          <Text style={styles.primaryButtonText}>Book a table</Text>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.navigate('/menu')}
          style={({ pressed }) => [styles.secondaryButton, pressed && styles.pressed]}>
          <Text style={styles.secondaryButtonText}>View menu</Text>
        </Pressable>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.cream },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingBottom: 28 },
  eyebrow: { color: colors.rust, fontSize: 18, fontWeight: '700', letterSpacing: 3, marginTop: 10 },
  title: { color: colors.ink, fontSize: 42, lineHeight: 48, fontWeight: '800', marginTop: 8 },
  intro: { color: colors.muted, fontSize: 18, lineHeight: 27, marginTop: 12, marginBottom: 20 },
  photo: {
    height: 210,
    overflow: 'hidden',
    borderRadius: 22,
    backgroundColor: '#E7B85F',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#B97A2E',
  },
  sun: { position: 'absolute', width: 74, height: 74, borderRadius: 37, backgroundColor: colors.paleGold, top: 24, right: 46 },
  archOuter: {
    position: 'absolute',
    bottom: 0,
    width: 150,
    height: 150,
    borderTopLeftRadius: 80,
    borderTopRightRadius: 80,
    backgroundColor: colors.rust,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  archInner: {
    width: 78,
    height: 100,
    borderTopLeftRadius: 42,
    borderTopRightRadius: 42,
    backgroundColor: '#F7E6C8',
  },
  photoCaption: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 12, backgroundColor: 'rgba(44,33,24,0.88)' },
  photoCaptionText: { color: '#FFFFFF', textAlign: 'center', fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  hoursCard: { backgroundColor: colors.paper, borderRadius: 16, padding: 18, marginTop: 18, marginBottom: 18, borderLeftWidth: 5, borderLeftColor: colors.gold },
  hoursLabel: { color: colors.rustDark, fontSize: 18, fontWeight: '700', letterSpacing: 1 },
  hours: { color: colors.ink, fontSize: 20, fontWeight: '600', marginTop: 6 },
  primaryButton: { minHeight: 60, borderRadius: 14, backgroundColor: colors.rust, justifyContent: 'center', alignItems: 'center', marginBottom: 12 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  secondaryButton: { minHeight: 60, borderRadius: 14, backgroundColor: colors.paper, borderWidth: 2, borderColor: colors.rust, justifyContent: 'center', alignItems: 'center' },
  secondaryButtonText: { color: colors.rustDark, fontSize: 20, fontWeight: '700' },
  bookingMessage: { color: colors.ink, fontSize: 24, fontWeight: '700', marginTop: 24 },
  pressed: { opacity: 0.82 },
});
