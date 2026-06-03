import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

const DOMAINS = [
  { key: 'memory', label: 'זיכרון', score: 520, color: '#6366f1' },
  { key: 'attention', label: 'תשומת לב', score: 610, color: '#8b5cf6' },
  { key: 'speed', label: 'מהירות', score: 480, color: '#ec4899' },
  { key: 'flexibility', label: 'גמישות', score: 550, color: '#10b981' },
  { key: 'problemSolving', label: 'פתרון בעיות', score: 590, color: '#f59e0b' },
];

const GAMES = [
  { id: 'reaction', name: 'זמן תגובה', icon: '⚡', color: '#6366f1' },
  { id: 'memory', name: 'זיכרון', icon: '🧠', color: '#8b5cf6' },
  { id: 'stroop', name: 'סטרופ', icon: '🎨', color: '#ec4899' },
  { id: 'tower', name: 'מגדל לונדון', icon: '🏗️', color: '#10b981' },
  { id: 'sequence', name: 'סדרות', icon: '🔢', color: '#f59e0b' },
  { id: 'nback', name: 'N-Back', icon: '🔄', color: '#3b82f6' },
];

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.greeting}>שלום, משתמש 👋</Text>
        <Text style={styles.subtitle}>מוכן לאימון היומי?</Text>
      </View>

      {/* LPI Card */}
      <View style={styles.lpiCard}>
        <Text style={styles.lpiTitle}>LPI כללי</Text>
        <Text style={styles.lpiScore}>537</Text>
        <View style={styles.lpiBar}>
          <View style={[styles.lpiFill, { width: '53.7%' }]} />
        </View>
      </View>

      {/* Domain Scores */}
      <Text style={styles.sectionTitle}>תחומים</Text>
      <View style={styles.domainsRow}>
        {DOMAINS.map((d) => (
          <View key={d.key} style={styles.domainItem}>
            <View style={[styles.domainRing, { borderColor: d.color }]}>
              <Text style={[styles.domainScore, { color: d.color }]}>{d.score}</Text>
            </View>
            <Text style={styles.domainLabel}>{d.label}</Text>
          </View>
        ))}
      </View>

      {/* Training Plan */}
      <View style={styles.planCard}>
        <Text style={styles.planTitle}>תוכנית אימון יומית</Text>
        <Text style={styles.planSubtitle}>3 משחקים · 15 דקות</Text>
        <Link href="/games" asChild>
          <TouchableOpacity style={styles.planButton}>
            <Text style={styles.planButtonText}>התחל אימון</Text>
          </TouchableOpacity>
        </Link>
      </View>

      {/* Quick Games */}
      <Text style={styles.sectionTitle}>משחקים מהירים</Text>
      <View style={styles.gamesGrid}>
        {GAMES.map((g) => (
          <Link key={g.id} href={`/games/${g.id}`} asChild>
            <TouchableOpacity style={styles.gameCard}>
              <Text style={styles.gameIcon}>{g.icon}</Text>
              <Text style={styles.gameName}>{g.name}</Text>
            </TouchableOpacity>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080c' },
  content: { padding: 20, paddingBottom: 40 },
  header: { marginBottom: 20 },
  greeting: { fontSize: 24, fontWeight: '800', color: '#fff' },
  subtitle: { fontSize: 14, color: 'rgba(255,255,255,0.5)', marginTop: 4 },
  lpiCard: {
    background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
    borderRadius: 20,
    padding: 24,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.2)',
  },
  lpiTitle: { fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: '600' },
  lpiScore: { fontSize: 42, fontWeight: '800', color: '#fff', marginVertical: 8 },
  lpiBar: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  lpiFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
    marginTop: 8,
  },
  domainsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  domainItem: { alignItems: 'center' },
  domainRing: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  domainScore: { fontSize: 14, fontWeight: '800' },
  domainLabel: { fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 6 },
  planCard: {
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  planTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  planSubtitle: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginTop: 4, marginBottom: 16 },
  planButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
  },
  planButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  gamesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gameCard: {
    width: '30%',
    aspectRatio: 1,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  gameIcon: { fontSize: 28, marginBottom: 8 },
  gameName: { fontSize: 12, color: 'rgba(255,255,255,0.7)', fontWeight: '600', textAlign: 'center' },
});
