import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '../theme';

const CATEGORIES = [
  { name: '׳׳“׳¢ ׳”׳׳•׳—', articles: 45, icon: 'flask', color: '#2ec4b6' },
  { name: '׳׳ ׳˜׳•׳׳™׳”', articles: 32, icon: 'body', color: '#a855f7' },
  { name: '׳ ׳•׳™׳¨׳•׳₪׳׳¡׳˜׳™׳•׳×', articles: 28, icon: 'refresh-circle', color: '#22c55e' },
  { name: '׳–׳™׳›׳¨׳•׳', articles: 36, icon: 'brain', color: '#f59e0b' },
  { name: '׳¨׳’׳©׳•׳×', articles: 24, icon: 'heart', color: '#f472b6' },
  { name: '׳׳׳™׳“׳”', articles: 30, icon: 'school', color: '#818cf8' },
  { name: 'בריאות הנפש', articles: 22, icon: 'medical', color: '#ef4444' },
  { name: 'מבוגרים ודמנציה', articles: 18, icon: 'fitness', color: '#06b6d4' },
];

const FACTS = [
  '׳”׳׳•׳— ׳©׳•׳§׳ ׳›-1.4 ׳§"׳’ ׳׳‘׳ ׳¦׳•׳¨׳ 20% ׳׳”׳׳ ׳¨׳’׳™׳” ׳©׳ ׳”׳’׳•׳£',
  '׳™׳© ׳‘׳¢׳¨׳ 86 ׳׳™׳׳™׳׳¨׳“ ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳‘׳׳•׳— ׳”׳׳ ׳•׳©׳™',
  '׳”׳”׳™׳₪׳•׳§׳׳׳₪׳•׳¡ ׳™׳›׳•׳ ׳׳™׳¦׳•׳¨ ׳›-700 ׳ ׳•׳™׳¨׳•׳ ׳™׳ ׳—׳“׳©׳™׳ ׳‘׳™׳•׳',
];

export default function ScienceScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>׳׳“׳¢ ׳”׳׳•׳—</Text>
        <Text style={styles.headerSubtitle}>׳—׳§׳•׳¨, ׳׳׳“, ׳’׳׳”</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Fact of the day */}
        <LinearGradient colors={['rgba(168,85,247,0.15)', 'rgba(46, 196, 182,0.1)']} style={styles.factCard}>
          <View style={styles.factBadge}>
            <Ionicons name="bulb" size={16} color="#fbbf24" />
            <Text style={styles.factBadgeText}>׳¢׳•׳‘׳“׳” ׳׳¢׳ ׳™׳™׳ ׳×</Text>
          </View>
          <Text style={styles.factText}>{FACTS[0]}</Text>
        </LinearGradient>

        {/* Categories */}
        <Text style={styles.sectionLabel}>׳§׳˜׳’׳•׳¨׳™׳•׳×</Text>
        <View style={styles.grid}>
          {CATEGORIES.map((cat) => (
            <TouchableOpacity key={cat.name} style={styles.catCard} activeOpacity={0.8}>
              <LinearGradient colors={[cat.color + '15', cat.color + '05']} style={styles.catGradient}>
                <View style={[styles.catIcon, { backgroundColor: cat.color + '25' }]}>
                  <Ionicons name={cat.icon as any} size={28} color={cat.color} />
                </View>
                <Text style={styles.catName}>{cat.name}</Text>
                <Text style={styles.catCount}>{cat.articles} ׳׳׳׳¨׳™׳</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgPrimary },
  header: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md, paddingBottom: Spacing.sm },
  headerTitle: { fontSize: 32, fontWeight: '800', color: Colors.textPrimary },
  headerSubtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  content: { padding: Spacing.lg },
  factCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(168,85,247,0.2)',
  },
  factBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  factBadgeText: { color: '#fbbf24', fontSize: 12, fontWeight: '700' },
  factText: { fontSize: 16, color: Colors.textPrimary, marginTop: Spacing.sm, lineHeight: 24, fontWeight: '500' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: Colors.primaryLight, letterSpacing: 1.5, marginBottom: Spacing.md },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  catCard: {
    width: '47%',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  catGradient: { padding: Spacing.lg, alignItems: 'center', minHeight: 130 },
  catIcon: {
    width: 56, height: 56, borderRadius: BorderRadius.lg,
    justifyContent: 'center', alignItems: 'center',
  },
  catName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.sm },
  catCount: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
});



