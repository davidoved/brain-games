import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '../theme';

const GAMES = [
  { name: '׳˜׳‘׳׳× ׳©׳•׳׳˜׳”', icon: 'grid', color: '#2ec4b6', desc: '׳—׳™׳₪׳•׳© ׳׳”׳™׳¨', locked: false },
  { name: '׳–׳׳ ׳×׳’׳•׳‘׳”', icon: 'flash', color: '#22c55e', desc: '׳׳”׳™׳¨׳•׳×', locked: false },
  { name: '׳¡׳˜roop', icon: 'color-palette', color: '#a855f7', desc: '׳¢׳™׳׳•׳× ׳¦׳‘׳¢׳™׳', locked: true },
  { name: '׳–׳™׳›׳¨׳•׳', icon: 'brain', color: '#f59e0b', desc: '׳—׳™׳–׳•׳§ ׳–׳™׳›׳¨׳•׳', locked: true },
  { name: '׳—׳©׳‘׳•׳ ׳׳”׳™׳¨', icon: 'calculator', color: '#ef4444', desc: '׳—׳©׳™׳‘׳” ׳׳”׳™׳¨׳”', locked: true },
  { name: 'N-Back', icon: 'repeat', color: '#818cf8', desc: '׳¢׳‘׳•׳“׳” ׳–׳™׳›׳¨׳•׳ ׳™׳×', locked: true },
  { name: '׳×׳‘׳ ׳™׳•׳×', icon: 'shapes', color: '#f472b6', desc: '׳–׳™׳”׳•׳™ ׳×׳‘׳ ׳™׳•׳×', locked: true },
  { name: '׳˜׳§׳¡׳˜׳™׳', icon: 'text', color: '#2ec4b6', desc: '׳׳”׳™׳¨׳•׳× ׳”׳§׳׳“׳”', locked: true },
];

export default function GamesScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>׳׳©׳—׳§׳™׳</Text>
        <Text style={styles.headerSubtitle}>8 ׳׳©׳—׳§׳™׳ ׳׳—׳™׳–׳•׳§ ׳”׳׳•׳—</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <View style={styles.grid}>
          {GAMES.map((game) => (
            <TouchableOpacity
              key={game.name}
              style={styles.gameCard}
              activeOpacity={0.8}
            >
              <LinearGradient
                colors={[game.color + '15', game.color + '05']}
                style={styles.cardGradient}
              >
                {game.locked && (
                  <View style={styles.lockBadge}>
                    <Ionicons name="lock-closed" size={14} color={Colors.textMuted} />
                  </View>
                )}
                <View style={[styles.gameIcon, { backgroundColor: game.color + '25' }]}>
                  <Ionicons name={game.icon as any} size={28} color={game.color} />
                </View>
                <Text style={styles.gameName}>{game.name}</Text>
                <Text style={styles.gameDesc}>{game.desc}</Text>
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
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.md },
  gameCard: {
    width: '47%',
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  cardGradient: { padding: Spacing.lg, alignItems: 'center', minHeight: 140 },
  lockBadge: {
    position: 'absolute', top: 8, right: 8,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 10, padding: 4,
  },
  gameIcon: {
    width: 56, height: 56, borderRadius: BorderRadius.lg,
    justifyContent: 'center', alignItems: 'center',
  },
  gameName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.sm },
  gameDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 4 },
});
