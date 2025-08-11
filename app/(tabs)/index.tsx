import { StyleSheet, Alert, Pressable } from "react-native";

import { Text, View } from "@/components/Themed";
import { triggerSOS } from "@/services/sosService";

export default function HomeScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text style={{ fontSize: 24, marginBottom: 16 }}>Secure Shield</Text>
      <Pressable
        style={({ pressed }) => [
          styles.sosButton,
          pressed && { opacity: 0.8, transform: [{ scale: 0.96 }] },
        ]}
        onPress={triggerSOS}
      >
        <Text style={styles.sosText}>SOS</Text>
      </Pressable>

      <View style={{ marginVertical: 16 }} />

      <Pressable
        style={styles.button}
        onPress={() => Alert.alert("AI Trigger")}
      >
        <Text style={styles.buttonText}>Simulate AI Trigger</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
  },
  button: {
    backgroundColor: "#007bff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
  },
  sosButton: {
    backgroundColor: "#d9534f",
    borderRadius: 100,
    width: 200,
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  sosText: {
    color: "#fff",
    fontSize: 48,
    fontWeight: "bold",
  },
});
