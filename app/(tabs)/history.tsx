// screens/History.tsx
import { useCallback, useState } from "react";
import { View, Text, Image, FlatList, StyleSheet } from "react-native";
import { getAlerts } from "@/services/dbService";
import { useFocusEffect } from "expo-router";

export default function HistoryScreen() {
  const [alerts, setAlerts] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadAlerts();
    }, [])
  );

  const loadAlerts = async () => {
    const data = await getAlerts();
    setAlerts(data);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={alerts}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.alertCard}>
            <Text style={styles.timestamp}>{item.timestamp}</Text>
            <Text>
              Lat: {item.latitude}, Lon: {item.longitude}
            </Text>
            {item.mediaPath ? (
              <Image
                source={{ uri: item.mediaPath }}
                style={{ width: 100, height: 100, marginTop: 5 }}
              />
            ) : null}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  alertCard: {
    backgroundColor: "#f9f9f9",
    padding: 10,
    borderRadius: 8,
    marginBottom: 10,
  },
  timestamp: { fontWeight: "bold" },
});
