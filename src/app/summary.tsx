import { useDriveStore } from "@/store/driveStore";
import { Text, View } from "react-native";

export default function SummaryScreen() {
  const score = useDriveStore((state) => state.score);

  const events = useDriveStore((state) => state.events);

  const startTime = useDriveStore((state) => state.startTime);

  const endTime = useDriveStore((state) => state.endTime);

  const duration =
    startTime && endTime ? Math.floor((endTime - startTime) / 1000) : 0;
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0A0A0A",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text
        style={{
          color: "white",
          fontSize: 60,
          fontWeight: "700",
        }}
      >
        {score}
      </Text>

      <Text
        style={{
          color: "#22C55E",
          marginBottom: 30,
        }}
      >
        Final Score
      </Text>

      <Text style={{ color: "white" }}>Events: {events.length}</Text>

      <Text style={{ color: "white" }}>Duration: {duration}s</Text>
    </View>
  );
}
