import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👤</Text>
        </View>
        <Text style={styles.name}>משתמש</Text>
        <Text style={styles.email}>user@example.com</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>Premium</Text>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>45</Text>
          <Text style={styles.statLabel}>ימי רצף</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>128</Text>
          <Text style={styles.statLabel}>משחקים</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>12.5h</Text>
          <Text style={styles.statLabel}>זמן אימון</Text>
        </View>
      </View>

      <View style={styles.menu}>
        {[
          { label: 'עריכת פרופיל', icon: '✏️' },
          { label: 'הגדרות', icon: '⚙️' },
          { label: 'התראות', icon: '🔔' },
          { label: 'מנוי', icon: '💎' },
          { label: 'ייצוא נתונים', icon: '📤' },
          { label: 'עזרה', icon: '❓' },
          { label: 'יציאה', icon: '🚪' },
        ].map((item) => (
          <TouchableOpacity key={item.label} style={styles.menuItem}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>←</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#08080c' },
  header: {
    alignItems: 'center',
    padding: 32,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(99,102,241,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  avatarText: { fontSize: 36 },
  name: { fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 4 },
  email: { fontSize: 13, color: 'rgba(255,255,255,0.4)', marginBottom: 12 },
  badge: {
    backgroundColor: 'rgba(99,102,241,0.15)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: { color: '#818cf8', fontSize: 12, fontWeight: '700' },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
  },
  statItem: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: '800', color: '#fff', marginBottom: 4 },
  statLabel: { fontSize: 12, color: 'rgba(255,255,255,0.4)' },
  menu: { padding: 16 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    backgroundColor: 'rgba(15,15,26,0.8)',
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  menuIcon: { fontSize: 18, marginLeft: 8 },
  menuLabel: { flex: 1, fontSize: 14, color: '#fff', fontWeight: '500' },
  menuArrow: { fontSize: 14, color: 'rgba(255,255,255,0.3)' },
});
