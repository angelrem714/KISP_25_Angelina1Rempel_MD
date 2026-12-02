import { Text, View, StyleSheet, Pressable, Switch, ScrollView } from 'react-native';
import { useWater } from '../../context/WaterContext';

export default function SettingsScreen() {
  const {
    dailyGoal,
    setDailyGoal,
    remindersEnabled,
    setRemindersEnabled,
    reminderInterval,
    setReminderInterval,
  } = useWater();

  const intervals = ['1 час', '1.5 часа', '2 часа', '3 часа'];

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Настройки</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Дневная норма воды</Text>
          <Text style={styles.cardDesc}>Установите комфортный объём на день (от 500 до 5000 мл)</Text>
          <View style={styles.goalControls}>
            <Pressable
              style={styles.stepBtn}
              onPress={() => setDailyGoal(Math.max(500, dailyGoal - 250))}
            >
              <Text style={styles.stepBtnText}>- 250 мл</Text>
            </Pressable>
            <Text style={styles.goalValue}>{dailyGoal} мл</Text>
            <Pressable
              style={styles.stepBtn}
              onPress={() => setDailyGoal(Math.min(5000, dailyGoal + 250))}
            >
              <Text style={styles.stepBtnText}>+ 250 мл</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.switchRow}>
            <View>
              <Text style={styles.cardTitle}>Напоминания о воде</Text>
              <Text style={styles.cardDesc}>Уведомления в течение дня</Text>
            </View>
            <Switch
              value={remindersEnabled}
              onValueChange={setRemindersEnabled}
              trackColor={{ false: '#485460', true: '#0fbcf9' }}
              thumbColor="#ffffff"
            />
          </View>

          {remindersEnabled && (
            <View style={styles.intervalsBlock}>
              <Text style={styles.intervalLabel}>Интервал напоминаний:</Text>
              <View style={styles.intervalsRow}>
                {intervals.map((item) => (
                  <Pressable
                    key={item}
                    style={[
                      styles.intervalBtn,
                      reminderInterval === item && styles.intervalBtnActive,
                    ]}
                    onPress={() => setReminderInterval(item)}
                  >
                    <Text
                      style={[
                        styles.intervalBtnText,
                        reminderInterval === item && styles.intervalBtnTextActive,
                      ]}
                    >
                      {item}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, backgroundColor: '#1e272e', alignItems: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 400 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#4bcffa', marginBottom: 20, textAlign: 'center' },
  card: { backgroundColor: '#2f3640', borderRadius: 20, padding: 20, marginBottom: 20 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#ffffff', marginBottom: 4 },
  cardDesc: { fontSize: 13, color: '#808e9b', marginBottom: 16 },
  goalControls: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  stepBtn: { backgroundColor: '#0fbcf9', paddingHorizontal: 14, paddingVertical: 10, borderRadius: 10 },
  stepBtnText: { color: '#1e272e', fontWeight: 'bold', fontSize: 14 },
  goalValue: { fontSize: 24, fontWeight: 'bold', color: '#ffffff' },
  switchRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  intervalsBlock: { borderTopWidth: 1, borderTopColor: '#485460', paddingTop: 14, marginTop: 8 },
  intervalLabel: { color: '#d2dae2', fontSize: 14, marginBottom: 10 },
  intervalsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  intervalBtn: { backgroundColor: '#1e272e', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  intervalBtnActive: { backgroundColor: '#4bcffa' },
  intervalBtnText: { color: '#d2dae2', fontSize: 13 },
  intervalBtnTextActive: { color: '#1e272e', fontWeight: 'bold' },
});
