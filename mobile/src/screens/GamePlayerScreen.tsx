import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Colors, Spacing, BorderRadius } from '../theme';

const { width } = Dimensions.get('window');

export default function GamePlayerScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  const { gameName } = route.params as { gameName: string };
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="close" size={28} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{gameName}</Text>
        <View style={{ width: 28 }} />
      </View>

      <View style={styles.gameArea}>
        <Text style={styles.score}>׳ ׳™׳§׳•׳“: {score}</Text>
        <Text style={styles.timer}>׳–׳׳: {timeLeft}s</Text>
        <Text style={styles.placeholder}>׳׳©׳—׳§: {gameName}</Text>
        <TouchableOpacity style={styles.playBtn} onPress={() => setScore(s => s + 10)}>
          <Text style={styles.playBtnText}>׳׳—׳¥ ׳׳ ׳™׳§׳•׳“!</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.bgPrimary },
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg, paddingVertical: Spacing.md,
  },
  headerTitle: { fontSize: 18, fontWeight: '700', color: Colors.textPrimary },
  gameArea: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: Spacing.lg },
  score: { fontSize: 24, fontWeight: '700', color: Colors.primary },
  timer: { fontSize: 18, color: Colors.textSecondary },
  placeholder: { fontSize: 16, color: Colors.textMuted },
  playBtn: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.xl, paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  playBtnText: { fontSize: 18, fontWeight: '700', color: '#fff' },
});
