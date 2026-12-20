import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MenuScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.content}>
        <Text style={styles.title}>Menu</Text>
        <Text style={styles.message}>Our menu is coming soon.</Text>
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
