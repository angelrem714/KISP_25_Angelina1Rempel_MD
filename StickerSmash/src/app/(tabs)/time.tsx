import { useState, useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function TimeScreen() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  const timeString = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  const dateString = `${pad(now.getDate())}_${pad(now.getMonth() + 1)}_${now.getFullYear()}`;

  return (
    <View style={styles.container}>
      <Text style={styles.timeText}>{timeString}</Text>
      <Text style={styles.dateText}>{dateString}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeText: {
    color: '#ffd33d',
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  dateText: {
    color: '#fff',
    fontSize: 28,
  },
});
