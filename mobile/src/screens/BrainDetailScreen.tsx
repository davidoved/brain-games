import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute } from '@react-navigation/native';
import { Colors, Spacing, BorderRadius } from '../theme';

export default function BrainDetailScreen() {
  const route = useRoute();
  const { name } = route.params as { name: string };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.content}>
        <LinearGradient colors={['rgba(46, 196, 182,0.1)', 'transparent']} style={styles.hero}>
          <Text style={styles.icon}>נ§ </Text>
          <Text style={styles.title}>{name}</Text>
          <Text style={styles.subtitle}>׳₪׳¨׳˜׳™׳ ׳׳“׳¢׳™׳™׳</Text>
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>׳×׳™׳׳•׳¨</Text>
          <Text style={styles.text}>
            {name} ׳”׳•׳ ׳׳—׳“ ׳׳—׳׳§׳™ ׳”׳׳•׳— ׳”׳—׳©׳•׳‘׳™׳ ׳‘׳™׳•׳×׳¨. ׳”׳•׳ ׳׳¢׳•׳¨׳‘ ׳‘׳×׳”׳׳™׳›׳™׳ ׳§׳•׳’׳ ׳™׳˜׳™׳‘׳™׳™׳ ׳¨׳‘׳™׳
            ׳›׳•׳׳ ׳׳׳™׳“׳”, ׳–׳™׳›׳¨׳•׳, ׳•׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>׳₪׳•׳ ׳§׳¦׳™׳•׳× ׳¢׳™׳§׳¨׳™׳•׳×</Text>
          {['׳¢׳™׳‘׳•׳“ ׳׳™׳“׳¢', '׳׳׳™׳“׳” ׳•׳–׳™׳›׳¨׳•׳', '׳×׳™׳׳•׳ ׳×׳ ׳•׳¢׳”', '׳•׳™׳¡׳•׳× ׳¨׳’׳©׳•׳×'].map((fn) => (
            <View key={fn} style={styles.functionRow}>
              <Ionicons name="checkmark-circle" size={20} color="#22c55e" />
              <Text style={styles.functionText}>{fn}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgPrimary },
  content: { padding: Spacing.lg },
  hero: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  icon: { fontSize: 48 },
  title: { fontSize: 24, fontWeight: '800', color: Colors.textPrimary, marginTop: Spacing.md },
  subtitle: { fontSize: 14, color: Colors.textSecondary, marginTop: 4 },
  section: { marginTop: Spacing.xl },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: Colors.primaryLight, marginBottom: Spacing.md },
  text: { fontSize: 15, color: Colors.textSecondary, lineHeight: 24 },
  functionRow: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm, gap: Spacing.sm },
  functionText: { fontSize: 15, color: Colors.textPrimary },
});
