import { useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { formatPrice, menuItems } from '../../data/menu';

const categories = ['Main dishes', 'Starters', 'Salads', 'Drinks'];

export default function MenuScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text accessibilityRole="header" style={styles.title}>Menu</Text>
        {categories.map((category) => (
          <View key={category} style={styles.group}>
            <Text accessibilityRole="header" style={styles.category}>{category}</Text>
            {menuItems.filter((item) => item.category === category).map((item) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={`${item.name}, ${formatPrice(item.priceUzs)}. View details`}
                onPress={() => router.push({ pathname: '/menu/[id]', params: { id: item.id } } as never)}
                style={({ pressed }) => [styles.row, pressed && styles.pressed]}>
                <View accessibilityLabel={`${item.name} image placeholder`} style={styles.photo}>
                  <Text style={styles.photoText}>PHOTO{ '\n' }PLACEHOLDER</Text>
                </View>
                <View style={styles.info}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.price}>{formatPrice(item.priceUzs)}</Text>
                </View>
                <Text accessibilityElementsHidden style={styles.arrow}>›</Text>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#FFF8EC' },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, paddingBottom: 32 },
  title: { color: '#2C2118', fontSize: 32, fontWeight: '800', marginBottom: 18 },
  group: { marginBottom: 12 },
  category: { color: '#702B16', fontSize: 22, fontWeight: '800', marginBottom: 10, marginTop: 10 },
  row: { minHeight: 104, flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 16, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#E4D4BC' },
  photo: { width: 78, height: 78, borderRadius: 12, backgroundColor: '#F2D9A5', alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#B97A2E' },
  photoText: { color: '#702B16', fontSize: 18, fontWeight: '700', textAlign: 'center' },
  info: { flex: 1, marginLeft: 14 },
  name: { color: '#2C2118', fontSize: 20, fontWeight: '700' },
  price: { color: '#702B16', fontSize: 18, fontWeight: '700', marginTop: 6 },
  arrow: { color: '#963D20', fontSize: 30, paddingHorizontal: 4 },
  pressed: { opacity: 0.8 },
});
