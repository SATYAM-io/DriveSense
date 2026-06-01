import { useAccelerometer } from "@/hooks/useAccelerometer";
import { useDriveStore } from "@/store/driveStore";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";

export default function DriveScreen() {
  const score = useDriveStore((state) => state.score);
  const addEvent = useDriveStore((state) => state.addEvent);

  const endDrive = useDriveStore((state) => state.endDrive);
  const { x, y, z } = useAccelerometer();

  const [maxX, setMaxX] = useState(0);

  useEffect(() => {
    setMaxX((prev) => Math.max(prev, Math.abs(x)));
  }, [x]);
  const [maxY, setMaxY] = useState(0);

  useEffect(() => {
    setMaxY((prev) => Math.max(prev, Math.abs(y)));
  }, [y]);

  const [maxZ, setMaxZ] = useState(0);

  useEffect(() => {
    setMaxZ((prev) => Math.max(prev, Math.abs(z)));
  }, [z]);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0A0A0A",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          backgroundColor: "#111",
          padding: 20,
          borderRadius: 16,
          width: "90%",
        }}
      >
        <Text style={{ color: "white" }}>X: {x.toFixed(3)}</Text>

        <Text style={{ color: "white" }}>Y: {y.toFixed(3)}</Text>

        <Text style={{ color: "white" }}>Z: {z.toFixed(3)}</Text>
      </View>

      <Text style={{ color: "yellow" }}>Peak X: {maxX.toFixed(2)}</Text>
      <Text style={{ color: "yellow" }}>Peak Y: {maxY.toFixed(2)}</Text>
      <Text style={{ color: "yellow" }}>Peak Z: {maxZ.toFixed(2)}</Text>

      <Text
        style={{
          color: "white",
          fontSize: 24,
        }}
      >
        Current Score
      </Text>

      <Text
        style={{
          color: "white",
          fontSize: 72,
          fontWeight: "700",
          marginBottom: 30,
        }}
      >
        {score}
      </Text>

      <Pressable
        style={{
          backgroundColor: "#EF4444",
          paddingHorizontal: 30,
          paddingVertical: 15,
          borderRadius: 12,
        }}
        onPress={() => {
          endDrive();
          router.push("/summary");
        }}
      >
        <Text
          style={{
            color: "white",
            fontWeight: "600",
          }}
        >
          END DRIVE
        </Text>
      </Pressable>
      <Pressable
        style={{
          backgroundColor: "#F59E0B",
          paddingHorizontal: 30,
          paddingVertical: 15,
          borderRadius: 12,
          marginBottom: 20,
        }}
        onPress={() =>
          addEvent({
            id: Date.now().toString(),
            type: "HARSH_BRAKE",
            timestamp: Date.now(),
            penalty: 5,
          })
        }
      >
        <Text style={{ color: "white" }}>FAKE HARSH BRAKE</Text>
      </Pressable>
    </View>
  );
}
