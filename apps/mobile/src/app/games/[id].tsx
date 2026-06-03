import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

const GAME_INFO: Record<string, { name: string; icon: string; description: string; domains: string[] }> = {
  reaction: {
    name: 'זמן תגובה',
    icon: '⚡',
    description: 'בדוק את זמן התגובה שלך — לחץ על הכפתור ברגע שהוא נדלק.',
    domains: ['מהירות', 'תשומת לב'],
  },
  memory: {
    name: 'זיכרון',
    icon: '🧠',
    description: 'זכור את סדר הלחצנים והחזר אותם.',
    domains: ['זיכרון', 'תשומת לב'],
  },
  stroop: {
    name: 'סטרופ',
    icon: '🎨',
    description: 'זהה את הצבע האמיתי של המילה, לא המשמעות.',
    domains: ['גמישות', 'תשומת לב'],
  },
  tower: {
    name: 'מגדל לונדון',
    icon: '🏗️',
    description: 'העבר כדורים בין מוטות כדי להתאים למצב היעד.',
    domains: ['פתרון בעיות', 'תכנון'],
  },
  sequence: {
    name: 'סדרות',
    icon: '🔢',
    description: 'זהה את החוקיות והשלם את הסדרה.',
    domains: ['זיכרון', 'מהירות'],
  },
  nback: {
    name: 'N-Back',
    icon: '🔄',
    description: 'זכור אם הגירוי הנוכחי זהה לגירוי N שלבים אחורה.',
    domains: ['זיכרון', 'תשומת לב'],
  },
  aim: {
    name: 'מאמן כיוון',
    icon: '🎯',
    description: 'לחץ על המטרות המופיעות במהירות.',
    domains: ['מהירות', 'תשומת לב'],
  },
  grid: {
    name: 'זיכרון רשת',
    icon: '🔲',
    description: 'זכור את מיקום הפריטים ברשת.',
    domains: ['זיכרון מרחבי'],
  },
  focus: {
    name: 'רשת מיקוד',
    icon: '👁️',
    description: 'מצא את המספרים בסדר עולה ברשת.',
    domains: ['תשומת לב', 'מהירות'],
  },
};

export default function GameScreen() {
  const { id } = useLocalSearchParams();
  const game = GAME_INFO[id as string];

  if (!game) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>משחק לא נמצא</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.icon}>{game.icon}</Text>
        <Text style={styles.title}>{game.name}</Text>
        <Text style={styles.description}>{game.description}</Text>
      </View>

      <View style={styles.meta}>
        <Text style={styles.metaLabel}>תחומים:</Text>
        <View style={styles.domainsRow}>
          {game.domains.map((d) => (
            <View key={d} style={styles.domainBadge}>
              <Text style={styles.domainText}>{d}</Text>
            </View>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.playButton}>
        <Text style={styles.playButtonText}>התחל משחק</Text>
      </TouchableOpacity>

      <Text style={styles.note}>המשחק עדיין בפיתוח · יהיה זמין בקרוב</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08080c',
    padding: 24,
    alignItems: 'center',
  },
  header: { alignItems: 'center', marginBottom: 32 },
  icon: { fontSize: 64, marginBottom: 16 },
  title: { fontSize: 24, fontWeight: '800', color: '#fff', marginBottom: 12 },
  description: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    lineHeight: 22,
  },
  meta: { width: '100%', marginBottom: 24 },
  metaLabel: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.4)',
    marginBottom: 8,
    fontWeight: '600',
  },
  domainsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  domainBadge: {
    backgroundColor: 'rgba(99,102,241,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  domainText: { color: '#818cf8', fontSize: 12, fontWeight: '600' },
  playButton: {
    width: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  playButtonText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  note: { fontSize: 12, color: 'rgba(255,255,255,0.3)' },
});
