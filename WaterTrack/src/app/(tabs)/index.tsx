import { Text, View, StyleSheet, Pressable, ScrollView } from 'react-native';
import { useWater } from '../../context/WaterContext';

export default function HomeScreen() {
  const { dailyGoal, waterIntake, history, addWater, undoLast, resetWater } = useWater();

  const today = new Date();
  const dateString = `${String(today.getDate()).padStart(2, '0')}.${String(
    today.getMonth() + 1
  ).padStart(2, '0')}.${today.getFullYear()}`;

  const progressPercent = Math.min(Math.round((waterIntake / dailyGoal) * 100), 100);
  const remaining = Math.max(dailyGoal - waterIntake, 0);

  const getStatusMessage = () => {
    if (waterIntake === 0) return 'Пора выпить первый стакан воды!';
    if (progressPercent < 50) return 'Хорошее начало, продолжайте!';
    if (progressPercent < 100) return `Осталось всего ${remaining} мл до цели!`;
    return 'Супер! Дневная норма выполнена!';
  };

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>WaterTrack</Text>
          <Text style={styles.date}>Сегодня: {dateString}</Text>
        </View>

        <View style={styles.progressCard}>
          <Text style={styles.statusText}>{getStatusMessage()}</Text>
          <Text style={styles.counterText}>
            {waterIntake} <Text style={styles.goalText}>/ {dailyGoal} мл</Text>
          </Text>

          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                {
                  width: `${progressPercent}%`,
                  backgroundColor: progressPercent >= 100 ? '#0be881' : '#4bcffa',
                },
              ]}
            />
          </View>
          <Text style={styles.percentText}>Выполнено: {progressPercent}%</Text>
        </View>

        <Text style={styles.sectionTitle}>Добавить воду</Text>
        <View style={styles.buttonsRow}>
          <Pressable style={styles.quickBtn} onPress={() => addWater(100)}>
            <Text style={styles.quickBtnAmount}>+100 мл</Text>
            <Text style={styles.quickBtnLabel}>Глоток</Text>
          </Pressable>
          <Pressable style={styles.quickBtn} onPress={() => addWater(250)}>
            <Text style={styles.quickBtnAmount}>+250 мл</Text>
            <Text style={styles.quickBtnLabel}>Стакан</Text>
          </Pressable>
          <Pressable style={styles.quickBtn} onPress={() => addWater(500)}>
            <Text style={styles.quickBtnAmount}>+500 мл</Text>
            <Text style={styles.quickBtnLabel}>Бутылка</Text>
          </Pressable>
        </View>

        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>Записи за сегодня ({history.length})</Text>
          {history.length > 0 && (
            <Pressable onPress={undoLast}>
              <Text style={styles.undoText}>Отменить последнее</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.historyCard}>
          {history.length === 0 ? (
            <Text style={styles.emptyHistory}>Пока нет записей. Нажмите кнопку выше!</Text>
          ) : (
            history.map((item) => (
              <View key={item.id} style={styles.historyItem}>
                <Text style={styles.historyAmount}>+ {item.amount} мл</Text>
                <Text style={styles.historyTime}>{item.time}</Text>
              </View>
            ))
          )}
        </View>

        <Pressable style={styles.resetButton} onPress={resetWater}>
          <Text style={styles.resetButtonText}>Сбросить день (Reset)</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, backgroundColor: '#1e272e', alignItems: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 400 },
  header: { alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 32, fontWeight: 'bold', color: '#4bcffa' },
  date: { fontSize: 15, color: '#d2dae2', marginTop: 4 },
  progressCard: { backgroundColor: '#2f3640', borderRadius: 20, padding: 20, alignItems: 'center', marginBottom: 24 },
  statusText: { fontSize: 14, color: '#ffd32a', marginBottom: 12, textAlign: 'center', fontWeight: '600' },
  counterText: { fontSize: 34, fontWeight: 'bold', color: '#ffffff', marginBottom: 14 },
  goalText: { fontSize: 20, color: '#808e9b', fontWeight: 'normal' },
  progressBarBg: { width: '100%', height: 18, backgroundColor: '#1e272e', borderRadius: 9, overflow: 'hidden' },
  progressBarFill: { height: '100%', borderRadius: 9 },
  percentText: { fontSize: 15, color: '#d2dae2', marginTop: 10 },
  sectionTitle: { fontSize: 17, fontWeight: 'bold', color: '#ffffff', marginBottom: 12 },
  buttonsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginBottom: 24 },
  quickBtn: { flex: 1, backgroundColor: '#0fbcf9', paddingVertical: 14, borderRadius: 14, alignItems: 'center' },
  quickBtnAmount: { color: '#1e272e', fontSize: 16, fontWeight: 'bold' },
  quickBtnLabel: { color: '#1e272e', fontSize: 13, marginTop: 2 },
  historyHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  undoText: { color: '#ffd32a', fontSize: 13, marginBottom: 12 },
  historyCard: { backgroundColor: '#2f3640', borderRadius: 16, padding: 14, marginBottom: 20 },
  emptyHistory: { color: '#808e9b', textAlign: 'center', fontSize: 14, paddingVertical: 10 },
  historyItem: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#3d4552' },
  historyAmount: { color: '#4bcffa', fontWeight: 'bold', fontSize: 15 },
  historyTime: { color: '#d2dae2', fontSize: 14 },
  resetButton: { paddingVertical: 13, borderRadius: 12, borderWidth: 1, borderColor: '#ff5e57', alignItems: 'center' },
  resetButtonText: { color: '#ff5e57', fontSize: 15, fontWeight: '600' },
});
