import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

const GAME_CATEGORIES = [
  {
    title: 'מהירות ותגובה',
    games: [
      { id: 'reaction', name: 'זמן תגובה', icon: '⚡', difficulty: 1 },
      { id: 'aim', name: 'מאמן כיוון', icon: '🎯', difficulty: 2 },
    ],
  },
  {
    title: 'זיכרון',
    games: [
      { id: 'memory', name: 'זיכרון', icon: '🧠', difficulty: 1 },
      { id: 'nback', name: 'N-Back', icon: '🔄', difficulty: 3 },
      { id: 'grid', name: 'זיכרון רשת', icon: '🔲', difficulty: 2 },
    ],
  },
  {
    title: 'תשומת לב',
    games: [
      { id: 'stroop', name: 'סטרופ', icon: '🎨', difficulty: 1 },
      { id: 'focus', name: 'רשת מיקוד', icon: '👁️', difficulty: 2 },
    ],
  },
  {
    title: 'פתרון בעיות',
    games: [
      { id: 'tower', name: 'מגדל לונדון', icon: '🏗️', difficulty: 3 },
      { id: 'sequence', name: 'סדרות', icon: '🔢', difficulty: 2 },
    ],
  },
];

export default function GamesScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {GAME_CATEGORIES.map((cat) => (
        <View key={cat.title} style={styles.category}>
          <Text style={styles.categoryTitle}>{cat.title}</Text>
          <View style={styles.gamesRow}>
            {cat.games.map((g) => (
              <Link key={g.id} href={`/games/${g.id}`} asChild>
                <TouchableOpacity style={styles.gameCard}>
                  <Text style={styles.gameIcon}>{g.icon}</Text>
                  <Text style={styles.gameName}>{g.name}</Text>
                  <View style={styles.difficultyRow}>
                    {Array.from({ length: 3 }, (_, i) => (
                      <View
                        key={i}
                        style={[
                          styles.difficultyDot,
                          i < g.difficulty && styles.difficultyActive,
                        ]}
                      />
                    ))}
                  </View>
                </TouchableOpacity>
              </Link>
            ))}
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080c' },
  content: { padding: 16, paddingBottom: 32 },
  category: { marginBottom: 24 },
  categoryTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 12,
  },
  gamesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  gameCard: {
    width: '30%',
    aspectRatio: 0.85,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
    padding: 8,
  },
  gameIcon: { fontSize: 28, marginBottom: 8 },
  gameName: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 8,
  },
  difficultyRow: {
    flexDirection: 'row',
    gap: 4,
  },
  difficultyDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  difficultyActive: {
    backgroundColor: '#6366f1',
  },
});
