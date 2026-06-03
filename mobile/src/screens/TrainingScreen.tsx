import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '../theme';

const PROGRAMS = [
  { name: '׳׳™׳׳•׳ ׳–׳™׳›׳¨׳•׳', level: '׳׳×׳—׳™׳', duration: '10 ׳“׳§', icon: 'brain', color: '#2ec4b6', progress: 75 },
  { name: '׳׳”׳™׳¨׳•׳× ׳—׳©׳™׳‘׳”', level: '׳‘׳™׳ ׳•׳ ׳™', duration: '15 ׳“׳§', icon: 'flash', color: '#a855f7', progress: 40 },
  { name: '׳§׳©׳‘ ׳•׳¨׳™׳›׳•׳–', level: '׳׳×׳§׳“׳', duration: '20 ׳“׳§', icon: 'eye', color: '#22c55e', progress: 20 },
  { name: '׳×׳₪׳™׳¡׳” ׳׳¨׳—׳‘׳™׳×', level: '׳׳×׳—׳™׳', duration: '12 ׳“׳§', icon: 'cube', color: '#f59e0b', progress: 0 },
  { name: '׳©׳₪׳” ׳•׳׳•׳’׳™׳§׳”', level: '׳‘׳™׳ ׳•׳ ׳™', duration: '18 ׳“׳§', icon: 'chatbubbles', color: '#f472b6', progress: 0 },
];

const DAILY_CHALLENGE = {
  title: '׳׳×׳’׳¨ ׳”׳™׳•׳',
  desc: '׳”׳©׳׳ 3 ׳׳©׳—׳§׳™׳ ׳‘׳¨׳¦׳£ ׳‘׳׳™ ׳˜׳¢׳•׳×',
  reward: '150 ׳ ׳§׳•׳“׳•׳× + ׳×׳’ ׳´׳¨׳¦׳£׳´',
};

export default function TrainingScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>׳׳™׳׳•׳ ׳׳•׳—׳™</Text>
        <Text style={styles.headerSubtitle}>5 ׳×׳•׳›׳ ׳™׳•׳× ׳׳™׳׳•׳ ׳׳•׳×׳׳׳•׳×</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Daily Challenge */}
        <LinearGradient
          colors={['rgba(46, 196, 182, 0.15)', 'rgba(168, 85, 247, 0.1)']}
          style={styles.challengeCard}
        >
          <View style={styles.challengeBadge}>
            <Ionicons name="flame" size={16} color="#f59e0b" />
            <Text style={styles.challengeBadgeText}>׳׳×׳’׳¨ ׳™׳•׳׳™</Text>
          </View>
          <Text style={styles.challengeTitle}>{DAILY_CHALLENGE.title}</Text>
          <Text style={styles.challengeDesc}>{DAILY_CHALLENGE.desc}</Text>
          <Text style={styles.challengeReward}>נ† {DAILY_CHALLENGE.reward}</Text>
        </LinearGradient>

        {/* Programs */}
        <Text style={styles.sectionLabel}>׳×׳•׳›׳ ׳™׳•׳× ׳׳™׳׳•׳</Text>
        {PROGRAMS.map((program) => (
          <TouchableOpacity key={program.name} style={styles.programCard} activeOpacity={0.8}>
            <View style={[styles.programIcon, { backgroundColor: program.color + '20' }]}>
              <Ionicons name={program.icon as any} size={24} color={program.color} />
            </View>
            <View style={styles.programInfo}>
              <Text style={styles.programName}>{program.name}</Text>
              <Text style={styles.programMeta}>{program.level} ֲ· {program.duration}</Text>
              {/* Progress bar */}
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${program.progress}%`, backgroundColor: program.color }]} />
              </View>
            </View>
            <Ionicons name="chevron-back" size={20} color={Colors.textMuted} />
          </TouchableOpacity>
        ))}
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
  challengeCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    borderWidth: 1,
    borderColor: 'rgba(46, 196, 182, 0.2)',
  },
  challengeBadge: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  challengeBadgeText: { color: '#f59e0b', fontSize: 12, fontWeight: '700' },
  challengeTitle: { fontSize: 20, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.sm },
  challengeDesc: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  challengeReward: { fontSize: 13, color: Colors.primaryLight, marginTop: Spacing.sm, fontWeight: '600' },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: Colors.primaryLight, letterSpacing: 1.5, marginBottom: Spacing.md },
  programCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  programIcon: {
    width: 48, height: 48, borderRadius: BorderRadius.md,
    justifyContent: 'center', alignItems: 'center',
  },
  programInfo: { flex: 1, marginLeft: Spacing.md },
  programName: { fontSize: 16, fontWeight: '700', color: Colors.textPrimary },
  programMeta: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  progressBar: {
    height: 4, backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2, marginTop: Spacing.sm, overflow: 'hidden',
  },
  progressFill: { height: '100%', borderRadius: 2 },
});
