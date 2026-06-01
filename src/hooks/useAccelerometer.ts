import { Accelerometer } from "expo-sensors";
import { useEffect, useState } from "react";

export function useAccelerometer() {
  const [data, setData] = useState({
    x: 0,
    y: 0,
    z: 0,
  });

  useEffect(() => {
    Accelerometer.setUpdateInterval(200);

    const subscription = Accelerometer.addListener(
      (accelerometerData) => {
        setData(accelerometerData);
      }
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return data;
}