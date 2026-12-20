import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice, menuItems } from '../../data/menu';
import { useBookingStore } from '../../data/bookingStore';

export default function DishDetailsScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const store = useBookingStore();
  const item = menuItems.find((dish) => dish.id === id);

  if (!item) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.content}>
          <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>‹  Back to menu</Text>
          </Pressable>
          <Text style={styles.name}>Dish not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable accessibilityRole="button" onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>‹  Back to menu</Text>
        </Pressable>
        <View accessibilityLabel={`${item.name} image placeholder`} style={styles.photo}>
          <Text style={styles.photoText}>DISH PHOTO{ '\n' }PLACEHOLDER</Text>
        </View>
        <Text accessibilityRole="header" style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
        <View style={styles.detailCard}>
          <Text style={styles.detailLabel}>Preparation time</Text>
          <Text style={styles.detailValue}>{item.prepTimeMin} minutes</Text>
        </View>
        <Pressable accessibilityRole="button" onPress={() => { if (store.draft) { store.addItem(item); router.replace('/preorder' as never); } else router.push('/booking'); }} style={styles.disabledButton}>
          <Text style={styles.disabledButtonText}>{store.draft ? 'Add to pre-order' : 'Book a table to pre-order'}</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF8EC' },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingBottom: 32 },
  backButton: { minHeight: 56, justifyContent: 'center', alignSelf: 'flex-start', paddingHorizontal: 8 },
  backText: { color: '#702B16', fontSize: 18, fontWeight: '700' },
  photo: { height: 250, borderRadius: 20, backgroundColor: '#F2D9A5', borderWidth: 1, borderColor: '#B97A2E', alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  photoText: { color: '#702B16', fontSize: 20, textAlign: 'center', fontWeight: '800', letterSpacing: 1 },
  name: { color: '#2C2118', fontSize: 30, fontWeight: '800', marginTop: 22 },
  price: { color: '#702B16', fontSize: 22, fontWeight: '700', marginTop: 8 },
  detailCard: { backgroundColor: '#FFFFFF', borderRadius: 16, padding: 18, marginTop: 20, borderLeftWidth: 5, borderLeftColor: '#D49A37' },
  detailLabel: { color: '#594638', fontSize: 18, fontWeight: '600' },
  detailValue: { color: '#2C2118', fontSize: 20, fontWeight: '700', marginTop: 6 },
  disabledButton: { minHeight: 60, borderRadius: 14, backgroundColor: '#963D20', alignItems: 'center', justifyContent: 'center', marginTop: 24, opacity: 0.58 },
  disabledButtonText: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
});
