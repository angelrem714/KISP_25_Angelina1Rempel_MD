import { useState } from 'react';
import { Text, View, StyleSheet, Pressable } from 'react-native';

export default function Index() {
  const dailyGoal = 2000;
  const [waterIntake, setWaterIntake] = useState(0);

  const today = new Date();
  const dateString = `${String(today.getDate()).padStart(2, '0')}.${String(
    today.getMonth() + 1
  ).padStart(2, '0')}.${today.getFullYear()}`;

  const progressPercent = Math.min(Math.round((waterIntake / dailyGoal) * 100), 100);

  const addWater = (amount: number) => {
    setWaterIntake((prev) => prev + amount);
  };

  const resetWater = () => {
    setWaterIntake(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>WaterTrack</Text>
      <Text style={styles.date}>{dateString}</Text>

      <View style={styles.progressCard}>
        <Text style={styles.counterText}>
          {waterIntake} / {dailyGoal} мл
        </Text>
        <Text style={styles.percentText}>Выполнено: {progressPercent}%</Text>

        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: `${progressPercent}%` }]} />
        </View>
      </View>

      <View style={styles.buttonsContainer}>
        <Pressable style={styles.addButton} onPress={() => addWater(250)}>
          <Text style={styles.addButtonText}>+ 250 мл (Стакан)</Text>
        </Pressable>

        <Pressable style={styles.addButton} onPress={() => addWater(500)}>
          <Text style={styles.addButtonText}>+ 500 мл (Бутылка)</Text>
        </Pressable>

        <Pressable style={styles.resetButton} onPress={resetWater}>
          <Text style={styles.resetButtonText}>Сбросить (Reset)</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e272e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#4bcffa',
    marginBottom: 4,
  },
  date: {
    fontSize: 16,
    color: '#d2dae2',
    marginBottom: 30,
  },
  progressCard: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: '#2f3640',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 30,
  },
  counterText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  percentText: {
    fontSize: 16,
    color: '#4bcffa',
    marginBottom: 16,
  },
  progressBarBg: {
    width: '100%',
    height: 16,
    backgroundColor: '#1e272e',
    borderRadius: 8,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#4bcffa',
  },
  buttonsContainer: {
    width: '100%',
    maxWidth: 340,
    gap: 12,
  },
  addButton: {
    backgroundColor: '#0fbcf9',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#1e272e',
    fontSize: 18,
    fontWeight: 'bold',
  },
  resetButton: {
    marginTop: 8,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ff5e57',
    alignItems: 'center',
  },
  resetButtonText: {
    color: '#ff5e57',
    fontSize: 16,
    fontWeight: '600',
  },
});
