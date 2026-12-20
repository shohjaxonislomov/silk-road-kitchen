import { Tabs } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { BookingProvider } from '../data/bookingStore';

const colors = {
  cream: '#FFF8EC',
  ink: '#2C2118',
  rust: '#963D20',
  muted: '#594638',
};

export default function RootLayout() {
  return (
    <BookingProvider>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{
          headerShown: false,
          sceneStyle: { backgroundColor: colors.cream },
          tabBarActiveTintColor: colors.rust,
          tabBarInactiveTintColor: colors.muted,
          tabBarLabelStyle: { fontSize: 18, fontWeight: '600' },
          tabBarItemStyle: { minHeight: 64, paddingVertical: 8 },
          tabBarStyle: { minHeight: 72, backgroundColor: '#FFFFFF', borderTopColor: '#E4D4BC' },
        }}>
        <Tabs.Screen name="index" options={{ title: 'Home', tabBarAccessibilityLabel: 'Home tab' }} />
        <Tabs.Screen name="menu" options={{ title: 'Menu', tabBarAccessibilityLabel: 'Menu tab' }} />
        <Tabs.Screen name="bookings" options={{ title: 'My Bookings', tabBarAccessibilityLabel: 'My Bookings tab' }} />
        <Tabs.Screen name="booking" options={{ href: null }} />
        <Tabs.Screen name="preorder" options={{ href: null }} />
        <Tabs.Screen name="confirmation" options={{ href: null }} />
      </Tabs>
    </BookingProvider>
  );
}
