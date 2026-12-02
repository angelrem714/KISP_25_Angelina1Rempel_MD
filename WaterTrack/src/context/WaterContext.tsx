import React, { createContext, useContext, useState } from 'react';

export type DrinkLog = {
  id: string;
  amount: number;
  time: string;
};

type WaterContextType = {
  dailyGoal: number;
  setDailyGoal: (goal: number) => void;
  waterIntake: number;
  history: DrinkLog[];
  remindersEnabled: boolean;
  setRemindersEnabled: (val: boolean) => void;
  reminderInterval: string;
  setReminderInterval: (val: string) => void;
  addWater: (amount: number) => void;
  undoLast: () => void;
  resetWater: () => void;
};

const WaterContext = createContext<WaterContextType | undefined>(undefined);

export function WaterProvider({ children }: { children: React.ReactNode }) {
  const [dailyGoal, setDailyGoal] = useState(2000);
  const [waterIntake, setWaterIntake] = useState(0);
  const [history, setHistory] = useState<DrinkLog[]>([]);
  const [remindersEnabled, setRemindersEnabled] = useState(true);
  const [reminderInterval, setReminderInterval] = useState('2 часа');

  const addWater = (amount: number) => {
    const now = new Date();
    const timeString = `${String(now.getHours()).padStart(2, '0')}:${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    setWaterIntake((prev) => prev + amount);
    setHistory((prev) => [
      { id: String(Date.now()), amount, time: timeString },
      ...prev,
    ]);
  };

  const undoLast = () => {
    if (history.length === 0) return;
    const last = history[0];
    setWaterIntake((prev) => Math.max(prev - last.amount, 0));
    setHistory((prev) => prev.slice(1));
  };

  const resetWater = () => {
    setWaterIntake(0);
    setHistory([]);
  };

  return (
    <WaterContext.Provider
      value={{
        dailyGoal,
        setDailyGoal,
        waterIntake,
        history,
        remindersEnabled,
        setRemindersEnabled,
        reminderInterval,
        setReminderInterval,
        addWater,
        undoLast,
        resetWater,
      }}
    >
      {children}
    </WaterContext.Provider>
  );
}

export function useWater() {
  const context = useContext(WaterContext);
  if (!context) throw new Error('useWater must be used within WaterProvider');
  return context;
}
