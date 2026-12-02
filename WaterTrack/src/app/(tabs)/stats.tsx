import { Text, View, StyleSheet, ScrollView } from 'react-native';
import { useWater } from '../../context/WaterContext';

export default function StatsScreen() {
  const { dailyGoal, waterIntake } = useWater();

  const weekData = [
    { day: 'Пн', amount: 2000 },
    { day: 'Вт', amount: 1750 },
    { day: 'Ср', amount: 2250 },
    { day: 'Чт', amount: 1500 },
    { day: 'Пт', amount: 2000 },
    { day: 'Сб', amount: 1800 },
    { day: 'Вс', amount: waterIntake },
  ];

  const totalWeek = weekData.reduce((sum, item) => sum + item.amount, 0);
  const averageDaily = Math.round(totalWeek / 7);
  const completedDays = weekData.filter((item) => item.amount >= dailyGoal).length;

  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        <Text style={styles.title}>Статистика за неделю</Text>

        <View style={styles.chartCard}>
          <Text style={styles.cardSubtitle}>Потребление воды (Пн–Вс)</Text>
          <View style={styles.barsRow}>
            {weekData.map((item) => {
              const heightPercent = Math.min(Math.round((item.amount / dailyGoal) * 100), 100);
              const isGoalMet = item.amount >= dailyGoal;
              return (
                <View key={item.day} style={styles.barColumn}>
                  <Text style={styles.barValue}>{item.amount}</Text>
                  <View style={styles.barBg}>
                    <View
                      style={[
                        styles.barFill,
                        {
                          height: `${heightPercent}%`,
                          backgroundColor: isGoalMet ? '#0be881' : '#4bcffa',
                        },
                      ]}
                    />
                  </View>
                  <Text style={styles.barDay}>{item.day}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={styles.summaryRow}>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{averageDaily} мл</Text>
            <Text style={styles.summaryLabel}>Среднее в день</Text>
          </View>
          <View style={styles.summaryCard}>
            <Text style={styles.summaryNumber}>{completedDays} / 7</Text>
            <Text style={styles.summaryLabel}>Дней с нормой</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: { flexGrow: 1, backgroundColor: '#1e272e', alignItems: 'center', padding: 20 },
  container: { width: '100%', maxWidth: 400 },
  title: { fontSize: 26, fontWeight: 'bold', color: '#4bcffa', marginBottom: 20, textAlign: 'center' },
  chartCard: { backgroundColor: '#2f3640', borderRadius: 20, padding: 20, marginBottom: 20 },
  cardSubtitle: { color: '#d2dae2', fontSize: 15, marginBottom: 20, textAlign: 'center' },
  barsRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 180 },
  barColumn: { alignItems: 'center', flex: 1 },
  barValue: { color: '#808e9b', fontSize: 10, marginBottom: 6 },
  barBg: { width: 22, height: 130, backgroundColor: '#1e272e', borderRadius: 11, justifyContent: 'flex-end', overflow: 'hidden' },
  barFill: { width: '100%', borderRadius: 11 },
  barDay: { color: '#ffffff', fontSize: 13, fontWeight: 'bold', marginTop: 8 },
  summaryRow: { flexDirection: 'row', gap: 12 },
  summaryCard: { flex: 1, backgroundColor: '#2f3640', borderRadius: 16, padding: 18, alignItems: 'center' },
  summaryNumber: { fontSize: 22, fontWeight: 'bold', color: '#0be881', marginBottom: 6 },
  summaryLabel: { fontSize: 13, color: '#d2dae2', textAlign: 'center' },
});
