import React, { useRef, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions, Animated, RefreshControl,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as Haptics from 'expo-haptics';
import { Colors, Spacing, BorderRadius } from '../theme';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const SECTIONS = [
  { title: '׳׳©׳—׳§׳™׳', icon: 'game-controller', color: '#2ec4b6', screen: 'Games' as const, desc: '׳©׳—׳§ ׳•׳©׳₪׳¨ ׳׳× ׳”׳׳•׳—' },
  { title: '׳׳™׳׳•׳', icon: 'fitness', color: '#a855f7', screen: 'Training' as const, desc: '׳×׳¨׳’׳™׳׳™׳ ׳™׳•׳׳™׳™׳' },
  { title: '׳׳“׳¢', icon: 'flask', color: '#2ec4b6', screen: 'Science' as const, desc: '׳’׳׳” ׳׳× ׳”׳׳•׳—' },
];

const BRAIN_PARTS = [
  { name: 'Cerebral Cortex', hebrew: '׳§׳׳™׳₪׳× ׳”׳׳•׳—', icon: 'נ§ ', color: '#2ec4b6' },
  { name: 'Hippocampus', hebrew: '׳”׳™׳₪׳•׳§׳׳₪׳•׳¡', icon: 'נ', color: '#a855f7' },
  { name: 'Amygdala', hebrew: '׳׳׳™׳’׳“׳׳”', icon: 'נ’«', color: '#f472b6' },
  { name: 'Cerebellum', hebrew: '׳׳•׳— ׳”׳§׳˜׳', icon: 'ג¡', color: '#2ec4b6' },
  { name: 'Thalamus', hebrew: '׳×׳׳׳•׳¡', icon: 'נ”®', color: '#818cf8' },
  { name: 'Hypothalamus', hebrew: '׳”׳™׳₪׳•׳×׳׳׳•׳¡', icon: 'נ¡ן¸', color: '#fbbf24' },
];

const DAILY_STATS = [
  { label: 'משחקים היום', value: '12', icon: 'trophy', borderColor: Colors.primary },
  { label: 'נקודות', value: '1,240', icon: 'star', borderColor: '#f59e0b' },
  { label: 'רצף ימים', value: '5', icon: 'flame', borderColor: '#ef4444' },
];

function BrainCard({ item, index, fadeAnim }: { item: typeof BRAIN_PARTS[0]; index: number; fadeAnim: Animated.Value }) {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const navigation = useNavigation();

  const onPressIn = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true }).start();
  };
  const onPressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 4, tension: 150, useNativeDriver: true }).start();
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    (navigation as any).navigate('BrainDetail', { name: item.name });
  };

  const itemFade = fadeAnim.interpolate({
    inputRange: [index * 60, index * 60 + 120],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const itemTranslate = fadeAnim.interpolate({
    inputRange: [index * 60, index * 60 + 120],
    outputRange: [20, 0],
    extrapolate: 'clamp',
  });

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }, { translateY: itemTranslate }], opacity: itemFade }}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={onPressIn}
        onPressOut={onPressOut}
        onPress={handlePress}
        style={[styles.brainCard, { borderLeftColor: item.color }]}
      >
        <LinearGradient
          colors={['rgba(255,255,255,0.08)', 'rgba(255,255,255,0.02)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.brainCardGradient}
        >
          <View style={[styles.brainIconWrapper, { backgroundColor: item.color + '18' }]}>
            <Text style={styles.brainIcon}>{item.icon}</Text>
          </View>
          <Text style={styles.brainHebrew}>{item.hebrew}</Text>
          <Text style={styles.brainName}>{item.name}</Text>
        </LinearGradient>
      </TouchableOpacity>
    </Animated.View>
  );
}

function SectionFade({ children, scrollY, startY, endY }: { children: React.ReactNode; scrollY: Animated.Value; startY: number; endY: number }) {
  const fade = scrollY.interpolate({ inputRange: [startY, endY], outputRange: [0, 1], extrapolate: 'clamp' });
  const translate = scrollY.interpolate({ inputRange: [startY, endY], outputRange: [30, 0], extrapolate: 'clamp' });
  return (
    <Animated.View style={{ opacity: fade, transform: [{ translateY: translate }] }}>
      {children}
    </Animated.View>
  );
}

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const brainFadeAnim = useRef(new Animated.Value(0)).current;
  const [refreshing, setRefreshing] = React.useState(false);
  const navigation = useNavigation();

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 120],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setTimeout(() => setRefreshing(false), 1200);
  }, []);

  useEffect(() => {
    const listener = scrollY.addListener(({ value }) => {
      brainFadeAnim.setValue(Math.max(0, value - 300));
    });
    return () => scrollY.removeListener(listener);
  }, [scrollY, brainFadeAnim]);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.View style={[styles.header, { opacity: headerOpacity }]}>
        <LinearGradient
          colors={['rgba(18,18,36,0.98)', 'rgba(18,18,36,0.85)']}
          style={styles.headerGradient}
        >
          <Text style={styles.headerTitle}>דע</Text>
        </LinearGradient>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}
        scrollEventThrottle={16}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} colors={[Colors.primary]} progressBackgroundColor="rgba(255,255,255,0.05)" />
        }
      >
        {/* Hero */}
        <View style={styles.hero}>
          <LinearGradient
            colors={['rgba(46, 196, 182, 0.12)', 'transparent']}
            style={styles.heroGlow}
          />
          <Text style={styles.heroTitle}>דע</Text>
          <Text style={styles.heroSubtitle}>אקדמיית אימון קוגניטיבי</Text>
          <Text style={styles.heroDesc}>900+ מודולים מוחיים, משחקים ותוכן מדעי</Text>

          <View style={styles.statsRow}>
            {DAILY_STATS.map((stat) => (
              <View key={stat.label} style={[styles.statBox, { borderLeftColor: stat.borderColor, borderLeftWidth: 2 }]}>
                <Ionicons name={stat.icon as any} size={18} color={stat.borderColor} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <SectionFade scrollY={scrollY} startY={50} endY={200}>
          <View style={styles.section}>
            <Text style={styles.sectionLabel}>התחל עכשיו</Text>
            <View style={styles.actionsGrid}>
              {SECTIONS.map((section) => (
                <TouchableOpacity
                  key={section.title}
                  style={styles.actionCard}
                  activeOpacity={0.9}
                  onPressIn={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                    (navigation as any).navigate(section.screen);
                  }}
                >
                  <LinearGradient
                    colors={[section.color + '18', section.color + '05']}
                    style={styles.actionGradient}
                  >
                    <View style={[styles.actionIcon, { backgroundColor: section.color + '20' }]}>
                      <Ionicons name={section.icon as any} size={28} color={section.color} />
                    </View>
                    <Text style={[styles.actionTitle, { color: section.color }]}>{section.title}</Text>
                    <Text style={styles.actionDesc}>{section.desc}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </SectionFade>

        {/* Brain Parts */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>חלקי המוח</Text>
          <View style={styles.brainGrid}>
            {BRAIN_PARTS.map((item, i) => (
              <BrainCard key={item.name} item={item} index={i} fadeAnim={brainFadeAnim} />
            ))}
          </View>
        </View>

        <View style={{ height: 100 }} />
      </Animated.ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.bgPrimary,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 60,
  },
  headerGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.primary,
  },
  scrollContent: {
    paddingTop: Spacing.lg,
  },
  hero: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xxl,
    alignItems: 'center',
    position: 'relative',
  },
  heroGlow: {
    position: 'absolute',
    top: -50,
    width: 300,
    height: 300,
    borderRadius: 150,
    opacity: 0.5,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: '900',
    color: Colors.textPrimary,
    textShadowColor: 'rgba(46, 196, 182, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 20,
  },
  heroSubtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primaryLight,
    marginTop: Spacing.sm,
  },
  heroDesc: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: Spacing.md,
    textAlign: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    marginTop: Spacing.xl,
    gap: Spacing.md,
  },
  statBox: {
    backgroundColor: Colors.bgCard,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    minWidth: 90,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
  },
  section: {
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.xl,
  },
  sectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: Colors.primaryLight,
    letterSpacing: 1.5,
    marginBottom: Spacing.md,
  },
  actionsGrid: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionCard: {
    flex: 1,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  actionGradient: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginTop: Spacing.sm,
  },
  actionDesc: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  brainGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  brainCard: {
    width: (width - Spacing.lg * 2 - Spacing.md) / 2,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    borderLeftWidth: 3,
  },
  brainCardGradient: {
    padding: Spacing.lg,
    alignItems: 'center',
  },
  brainIconWrapper: {
    width: 56,
    height: 56,
    borderRadius: BorderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  brainIcon: {
    fontSize: 28,
  },
  brainHebrew: {
    fontSize: 15,
    fontWeight: '700',
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  brainName: {
    fontSize: 11,
    color: Colors.textMuted,
    marginTop: 2,
    textAlign: 'center',
  },
});
