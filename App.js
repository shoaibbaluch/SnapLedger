import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {
  View, Text, StyleSheet, TouchableOpacity,
  ScrollView, SafeAreaView, StatusBar, Alert
} from 'react-native';

const Stack = createStackNavigator();

const EXPENSES = [
  { id: 1, merchant: 'KFC Gulshan', category: 'Food', amount: 1450, date: 'Today', emoji: '🍔' },
  { id: 2, merchant: 'Careem', category: 'Transport', amount: 320, date: 'Yesterday', emoji: '🚗' },
  { id: 3, merchant: 'Daraz', category: 'Shopping', amount: 2800, date: 'Apr 18', emoji: '🛍️' },
  { id: 4, merchant: 'Imtiaz Store', category: 'Groceries', amount: 3200, date: 'Apr 17', emoji: '🛒' },
];

function DashboardScreen({ navigation }) {
  const total = EXPENSES.reduce((sum, e) => sum + e.amount, 0);
  return (
    <SafeAreaView style={s.container}>
      <StatusBar barStyle="light-content" backgroundColor="#4F46E5" />
      <View style={s.header}>
        <View>
          <Text style={s.greeting}>Good morning 👋</Text>
          <Text style={s.headerTitle}>SnapLedger</Text>
        </View>
        <View style={s.avatar}><Text style={s.avatarText}>SB</Text></View>
      </View>
      <View style={s.summaryCard}>
        <Text style={s.summaryLabel}>Total Spent — April 2026</Text>
        <Text style={s.summaryAmount}>PKR {total.toLocaleString()}</Text>
        <View style={s.summaryRow}>
          <Text style={s.summaryMeta}>{EXPENSES.length} receipts</Text>
          <Text style={s.summaryMeta}>Top: Food</Text>
          <Text style={s.summaryMeta}>+12% vs last month</Text>
        </View>
      </View>
      <ScrollView style={s.list} showsVerticalScrollIndicator={false}>
        <Text style={s.sectionTitle}>Recent Receipts</Text>
        {EXPENSES.map(e => (
          <View key={e.id} style={s.receiptCard}>
            <View style={s.receiptIcon}>
              <Text style={{ fontSize: 20 }}>{e.emoji}</Text>
            </View>
            <View style={s.receiptInfo}>
              <Text style={s.merchant}>{e.merchant}</Text>
              <Text style={s.categoryText}>{e.category} · {e.date}</Text>
            </View>
            <Text style={s.amount}>PKR {e.amount.toLocaleString()}</Text>
          </View>
        ))}
        <View style={{ height: 100 }} />
      </ScrollView>
      <TouchableOpacity style={s.fab} onPress={() => navigation.navigate('Scan')}>
        <Text style={s.fabText}>+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

function ScanScreen({ navigation }) {
  return (
    <SafeAreaView style={s.scanContainer}>
      <StatusBar barStyle="light-content" backgroundColor="#111827" />
      <View style={s.scanTopBar}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={s.scanClose}>✕</Text>
        </TouchableOpacity>
        <Text style={s.scanTitle}>Scan Receipt</Text>
        <Text style={s.scanFlash}>⚡</Text>
      </View>
      <View style={s.scanViewfinder}>
        <View style={s.frameGuide}>
          <View style={[s.corner, s.cornerTL]} />
          <View style={[s.corner, s.cornerTR]} />
          <View style={[s.corner, s.cornerBL]} />
          <View style={[s.corner, s.cornerBR]} />
          <Text style={s.frameIcon}>🧾</Text>
          <Text style={s.frameHint}>Position receipt inside frame</Text>
        </View>
      </View>
      <View style={s.scanBottom}>
        <TouchableOpacity style={s.galleryBtn}
          onPress={() => Alert.alert('Gallery', 'Coming soon!')}>
          <Text style={s.galleryIcon}>🖼️</Text>
          <Text style={s.galleryLabel}>Gallery</Text>
        </TouchableOpacity>
        <TouchableOpacity style={s.shutterBtn}
          onPress={() => Alert.alert('📸 Photo taken!', 'AI is reading your receipt...')}>
          <View style={s.shutterInner} />
        </TouchableOpacity>
        <TouchableOpacity style={s.galleryBtn}
          onPress={() => Alert.alert('Manual Entry', 'Coming soon!')}>
          <Text style={s.galleryIcon}>⌨️</Text>
          <Text style={s.galleryLabel}>Manual</Text>
        </TouchableOpacity>
      </View>
      <Text style={s.scanHint}>AI will automatically read your receipt</Text>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
        <Stack.Screen name="Scan" component={ScanScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
  header: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', backgroundColor: '#4F46E5', padding: 20, paddingTop: 12 },
  greeting: { color: '#A5B4FC', fontSize: 13 },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: '700' },
  avatar: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#818CF8',
    alignItems: 'center', justifyContent: 'center' },
  avatarText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  summaryCard: { backgroundColor: '#4F46E5', margin: 16, borderRadius: 16, padding: 20 },
  summaryLabel: { color: '#A5B4FC', fontSize: 13, marginBottom: 4 },
  summaryAmount: { color: '#fff', fontSize: 32, fontWeight: '800', marginBottom: 12 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between' },
  summaryMeta: { color: '#C7D2FE', fontSize: 12 },
  list: { flex: 1, paddingHorizontal: 16 },
  sectionTitle: { fontSize: 17, fontWeight: '700', color: '#111827', marginVertical: 12 },
  receiptCard: { backgroundColor: '#fff', borderRadius: 12, padding: 14,
    flexDirection: 'row', alignItems: 'center', marginBottom: 10,
    borderWidth: 0.5, borderColor: '#E5E7EB' },
  receiptIcon: { width: 42, height: 42, borderRadius: 21, backgroundColor: '#EEF2FF',
    alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  receiptInfo: { flex: 1 },
  merchant: { fontSize: 14, fontWeight: '600', color: '#111827' },
  categoryText: { fontSize: 12, color: '#6B7280', marginTop: 2 },
  amount: { fontSize: 14, fontWeight: '700', color: '#4F46E5' },
  fab: { position: 'absolute', bottom: 30, alignSelf: 'center',
    width: 64, height: 64, borderRadius: 32, backgroundColor: '#4F46E5',
    alignItems: 'center', justifyContent: 'center', elevation: 8 },
  fabText: { color: '#fff', fontSize: 32, fontWeight: '300' },
  scanContainer: { flex: 1, backgroundColor: '#111827' },
  scanTopBar: { flexDirection: 'row', justifyContent: 'space-between',
    alignItems: 'center', padding: 20 },
  scanClose: { color: '#fff', fontSize: 20 },
  scanTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },
  scanFlash: { fontSize: 20 },
  scanViewfinder: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  frameGuide: { width: 260, height: 360, alignItems: 'center', justifyContent: 'center' },
  corner: { position: 'absolute', width: 28, height: 28, borderColor: '#4F46E5', borderWidth: 3 },
  cornerTL: { top: 0, left: 0, borderRightWidth: 0, borderBottomWidth: 0 },
  cornerTR: { top: 0, right: 0, borderLeftWidth: 0, borderBottomWidth: 0 },
  cornerBL: { bottom: 0, left: 0, borderRightWidth: 0, borderTopWidth: 0 },
  cornerBR: { bottom: 0, right: 0, borderLeftWidth: 0, borderTopWidth: 0 },
  frameIcon: { fontSize: 40, marginBottom: 12 },
  frameHint: { color: '#9CA3AF', fontSize: 13, textAlign: 'center' },
  scanBottom: { flexDirection: 'row', alignItems: 'center',
    justifyContent: 'space-around', paddingHorizontal: 30, paddingVertical: 20,
    backgroundColor: '#1F2937', borderTopLeftRadius: 24, borderTopRightRadius: 24 },
  galleryBtn: { alignItems: 'center' },
  galleryIcon: { fontSize: 24 },
  galleryLabel: { color: '#9CA3AF', fontSize: 11, marginTop: 4 },
  shutterBtn: { width: 72, height: 72, borderRadius: 36, backgroundColor: '#fff',
    alignItems: 'center', justifyContent: 'center', borderWidth: 3, borderColor: '#4F46E5' },
  shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#4F46E5' },
  scanHint: { color: '#6B7280', fontSize: 12, textAlign: 'center',
    paddingVertical: 12, backgroundColor: '#1F2937' },
});