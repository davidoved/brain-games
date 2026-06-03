import { View, Text, StyleSheet, ScrollView } from 'react-native';

const DOMAINS = [
  { key: 'memory', label: 'זיכרון', score: 520, color: '#6366f1' },
  { key: 'attention', label: 'תשומת לב', score: 610, color: '#8b5cf6' },
  { key: 'speed', label: 'מהירות', score: 480, color: '#ec4899' },
  { key: 'flexibility', label: 'גמישות', score: 550, color: '#10b981' },
  { key: 'problemSolving', label: 'פתרון בעיות', score: 590, color: '#f59e0b' },
  { key: 'language', label: 'שפה', score: 470, color: '#3b82f6' },
];

const WEEKLY_DATA = [
  { day: 'א', sessions: 2, minutes: 15 },
  { day: 'ב', sessions: 3, minutes: 22 },
  { day: 'ג', sessions: 1, minutes: 8 },
  { day: 'ד', sessions: 4, minutes: 30 },
  { day: 'ה', sessions: 2, minutes: 14 },
  { day: 'ו', sessions: 3, minutes: 20 },
  { day: 'ש', sessions: 2, minutes: 12 },
];

export default function AnalyticsScreen() {
  const maxScore = 1000;
  const overall = Math.round(DOMAINS.reduce((s, d) => s + d.score, 0) / DOMAINS.length);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.lpiCard}>
        <Text style={styles.lpiLabel}>LPI כללי</Text>
        <Text style={styles.lpiScore}>{overall}</Text>
        <View style={styles.lpiBar}>
          <View style={[styles.lpiFill, { width: `${(overall / maxScore) * 100}%` }]} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>תחומים</Text>
      {DOMAINS.map((d) => (
        <View key={d.key} style={styles.domainRow}>
          <Text style={styles.domainLabel}>{d.label}</Text>
          <View style={styles.domainBarContainer}>
            <View
              style={[
                styles.domainBar,
                { width: `${(d.score / maxScore) * 100}%`, backgroundColor: d.color },
              ]}
            />
          </View>
          <Text style={[styles.domainScore, { color: d.color }]}>{d.score}</Text>
        </View>
      ))}

      <Text style={styles.sectionTitle}>פעילות שבועית</Text>
      <View style={styles.weeklyRow}>
        {WEEKLY_DATA.map((d) => (
          <View key={d.day} style={styles.dayColumn}>
            <View style={styles.dayBarContainer}>
              <View
                style={[
                  styles.dayBar,
                  { height: `${(d.minutes / 35) * 100}%` },
                ]}
              />
            </View>
            <Text style={styles.dayLabel}>{d.day}</Text>
            <Text style={styles.dayValue}>{d.sessions}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080c' },
  content: { padding: 20, paddingBottom: 40 },
  lpiCard: {
    backgroundColor: 'rgba(99,102,241,0.1)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: 'rgba(99,102,241,0.2)',
    alignItems: 'center',
  },
  lpiLabel: { fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: '600' },
  lpiScore: { fontSize: 48, fontWeight: '800', color: '#fff', marginVertical: 8 },
  lpiBar: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  lpiFill: { height: '100%', backgroundColor: '#6366f1', borderRadius: 3 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
    marginTop: 8,
  },
  domainRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  domainLabel: { width: 90, fontSize: 13, color: 'rgba(255,255,255,0.6)' },
  domainBarContainer: {
    flex: 1,
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  domainBar: { height: '100%', borderRadius: 3 },
  domainScore: { width: 40, fontSize: 13, fontWeight: '700', textAlign: 'right' },
  weeklyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    height: 140,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  dayColumn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  dayBarContainer: {
    width: '60%',
    height: 80,
    justifyContent: 'flex-end',
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderRadius: 6,
    overflow: 'hidden',
  },
  dayBar: {
    width: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 6,
  },
  dayLabel: { fontSize: 11, color: 'rgba(255,255,255,0.4)', marginTop: 6 },
  dayValue: { fontSize: 11, color: '#6366f1', fontWeight: '700', marginTop: 2 },
});
