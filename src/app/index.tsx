import { useDriveStore } from "@/store/driveStore";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function DashboardScreen() {
  const startDrive = useDriveStore((state) => state.startDrive);
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DriveSense</Text>

      <Text style={styles.subtitle}>Driver Safety Analytics</Text>

      <View style={styles.scoreCard}>
        <Text style={styles.score}>100</Text>
        <Text style={styles.ready}>Ready To Drive</Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => {
          startDrive();
          router.push("/drive");
        }}
      >
        <Text style={styles.buttonText}>START DRIVE</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0A0A0A",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "700",
  },

  subtitle: {
    color: "#9CA3AF",
    marginTop: 8,
    marginBottom: 40,
  },

  scoreCard: {
    width: 220,
    height: 220,
    borderRadius: 110,
    borderWidth: 6,
    borderColor: "#22C55E",

    justifyContent: "center",
    alignItems: "center",

    marginBottom: 40,
  },

  score: {
    color: "#FFFFFF",
    fontSize: 64,
    fontWeight: "700",
  },

  ready: {
    color: "#22C55E",
    fontSize: 18,
  },

  button: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 16,
  },

  buttonText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
});
