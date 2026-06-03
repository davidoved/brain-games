import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View, StyleSheet } from 'react-native';

export default function RootLayout() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#08080c' },
          headerTintColor: '#fff',
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: '#08080c' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'דע' }} />
        <Stack.Screen name="games/index" options={{ title: 'משחקים' }} />
        <Stack.Screen name="games/[id]" options={{ title: 'משחק' }} />
        <Stack.Screen name="analytics" options={{ title: 'ניתוח' }} />
        <Stack.Screen name="profile" options={{ title: 'פרופיל' }} />
        <Stack.Screen name="coach" options={{ title: 'מאמן AI' }} />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08080c',
  },
});
