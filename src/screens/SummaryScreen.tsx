import { View, Text } from "react-native";

export default function SummaryScreen() {
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#0A0A0A",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ color: "white", fontSize: 28 }}>
        Summary Screen
      </Text>
    </View>
  );
}