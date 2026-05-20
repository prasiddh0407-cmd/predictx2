export interface SensorReading {
  timestamp: string;
  temperature: number;
  vibration: number;
  current: number;
}

export interface Alert {
  id: string;
  type: 'warning' | 'critical' | 'info';
  message: string;
  timestamp: string;
  sensor: string;
}

export const generateInitialData = (count: number): SensorReading[] => {
  const data: SensorReading[] = [];
  const now = new Date();
  for (let i = count; i > 0; i--) {
    const time = new Date(now.getTime() - i * 5000);
    data.push({
      timestamp: time.toLocaleTimeString(),
      temperature: 45 + Math.random() * 15,
      vibration: 0.2 + Math.random() * 0.5,
      current: 10 + Math.random() * 5,
    });
  }
  return data;
};

export const getNextReading = (prevReading: SensorReading): SensorReading => {
  const now = new Date();
  return {
    timestamp: now.toLocaleTimeString(),
    temperature: Math.max(30, Math.min(100, prevReading.temperature + (Math.random() - 0.5) * 5)),
    vibration: Math.max(0, Math.min(2, prevReading.vibration + (Math.random() - 0.5) * 0.1)),
    current: Math.max(0, Math.min(20, prevReading.current + (Math.random() - 0.5) * 1)),
  };
};

export const checkAlerts = (reading: SensorReading): Alert | null => {
  if (reading.temperature > 85) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      type: 'critical',
      message: `High temperature detected: ${reading.temperature.toFixed(1)}°C`,
      timestamp: new Date().toLocaleTimeString(),
      sensor: 'Temp-S1',
    };
  }
  if (reading.vibration > 1.2) {
    return {
      id: Math.random().toString(36).substr(2, 9),
      type: 'warning',
      message: `Abnormal vibration levels: ${reading.vibration.toFixed(2)}g`,
      timestamp: new Date().toLocaleTimeString(),
      sensor: 'Vib-V1',
    };
  }
  return null;
};
