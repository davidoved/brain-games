import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing, BorderRadius } from '../theme';

const STATS = [
  { label: '׳׳©׳—׳§׳™׳', value: '128', icon: 'game-controller', color: '#2ec4b6' },
  { label: '׳ ׳§׳•׳“׳•׳×', value: '4,320', icon: 'star', color: '#f59e0b' },
  { label: '׳¨׳¦׳£', value: '12', icon: 'flame', color: '#ef4444' },
  { label: '׳“׳§׳•׳×', value: '340', icon: 'time', color: '#22c55e' },
];

const ACHIEVEMENTS = [
  { name: '׳׳×׳—׳™׳', desc: '׳©׳—׳§ 10 ׳׳©׳—׳§׳™׳', unlocked: true, icon: 'ribbon' },
  { name: '׳׳•׳׳—׳” ׳–׳™׳›׳¨׳•׳', desc: '׳”׳©׳’ 1000 ׳ ׳§׳•׳“׳•׳×', unlocked: true, icon: 'brain' },
  { name: '׳¨׳¦׳£ ׳©׳ 7', desc: '׳©׳—׳§ 7 ׳™׳׳™׳ ׳‘׳¨׳¦׳£', unlocked: true, icon: 'flame' },
  { name: '׳©׳—׳§׳ ׳׳”׳™׳¨', desc: '׳©׳—׳§ ׳׳×׳—׳× ׳-2 ׳©׳ ׳™׳•׳×', unlocked: false, icon: 'flash' },
  { name: '׳׳“׳¢׳', desc: '׳§׳¨׳ 20 ׳׳׳׳¨׳™׳', unlocked: false, icon: 'flask' },
  { name: '׳׳׳•׳£', desc: '׳”׳©׳׳ ׳›׳ ׳”׳׳©׳—׳§׳™׳', unlocked: false, icon: 'trophy' },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <LinearGradient colors={['#2ec4b6', '#a855f7']} style={styles.avatarRing}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>נ‘₪</Text>
            </View>
          </LinearGradient>
          <Text style={styles.userName}>׳׳©׳×׳׳©</Text>
          <Text style={styles.userLevel}>׳¨׳׳” 12 ֲ· 4,320 ׳ ׳§׳•׳“׳•׳×</Text>
        </View>

        {/* Stats */}
        <View style={styles.statsRow}>
          {STATS.map((stat) => (
            <View key={stat.label} style={styles.statBox}>
              <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
                <Ionicons name={stat.icon as any} size={20} color={stat.color} />
              </View>
              <Text style={styles.statValue}>{stat.value}</Text>
              <Text style={styles.statLabel}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {/* Achievements */}
        <Text style={styles.sectionLabel}>׳”׳™׳©׳’׳™׳</Text>
        {ACHIEVEMENTS.map((ach) => (
          <View key={ach.name} style={[styles.achievement, !ach.unlocked && styles.achievementLocked]}>
            <View style={[styles.achIcon, ach.unlocked ? { backgroundColor: '#2ec4b620' } : { backgroundColor: 'rgba(255,255,255,0.05)' }]}>
              <Ionicons name={ach.icon as any} size={24} color={ach.unlocked ? '#2ec4b6' : Colors.textMuted} />
            </View>
            <View style={styles.achInfo}>
              <Text style={[styles.achName, !ach.unlocked && { color: Colors.textMuted }]}>{ach.name}</Text>
              <Text style={styles.achDesc}>{ach.desc}</Text>
            </View>
            {ach.unlocked && <Ionicons name="checkmark-circle" size={24} color="#22c55e" />}
          </View>
        ))}

        {/* Buttons */}
        <TouchableOpacity style={styles.settingsBtn} activeOpacity={0.8}>
          <Ionicons name="settings-outline" size={20} color={Colors.textPrimary} />
          <Text style={styles.settingsText}>׳”׳’׳“׳¨׳•׳×</Text>
          <Ionicons name="chevron-back" size={20} color={Colors.textMuted} />
        </TouchableOpacity>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgPrimary },
  content: { padding: Spacing.lg },
  avatarSection: { alignItems: 'center', paddingVertical: Spacing.xl },
  avatarRing: {
    width: 96, height: 96, borderRadius: 48,
    justifyContent: 'center', alignItems: 'center',
    padding: 3,
  },
  avatar: {
    width: 90, height: 90, borderRadius: 45,
    backgroundColor: Colors.bgSecondary,
    justifyContent: 'center', alignItems: 'center',
  },
  avatarText: { fontSize: 40 },
  userName: { fontSize: 24, fontWeight: '700', color: Colors.textPrimary, marginTop: Spacing.md },
  userLevel: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  statsRow: {
    flexDirection: 'row',
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  statBox: { flex: 1, alignItems: 'center' },
  statIcon: {
    width: 40, height: 40, borderRadius: BorderRadius.md,
    justifyContent: 'center', alignItems: 'center',
  },
  statValue: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary, marginTop: 4 },
  statLabel: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  sectionLabel: { fontSize: 13, fontWeight: '700', color: Colors.primaryLight, letterSpacing: 1.5, marginTop: Spacing.xl, marginBottom: Spacing.md },
  achievement: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  achievementLocked: { opacity: 0.6 },
  achIcon: {
    width: 44, height: 44, borderRadius: BorderRadius.md,
    justifyContent: 'center', alignItems: 'center',
  },
  achInfo: { flex: 1, marginLeft: Spacing.md },
  achName: { fontSize: 15, fontWeight: '700', color: Colors.textPrimary },
  achDesc: { fontSize: 12, color: Colors.textSecondary, marginTop: 2 },
  settingsBtn: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginTop: Spacing.lg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    gap: Spacing.md,
  },
  settingsText: { flex: 1, fontSize: 16, fontWeight: '600', color: Colors.textPrimary },
});
