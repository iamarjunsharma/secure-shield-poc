import * as Location from "expo-location";
import { saveAlert } from "./dbService";
import { captureSilentMedia } from "@/utils/mediaCapture";
import { triggerLocalNotification } from "@/utils/notifications";
import { startRetryOnNetworkReconnect } from "./syncService";

export async function triggerSOS() {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      console.error("Location permission denied");
      return;
    }

    const location = await Location.getCurrentPositionAsync({});
    const timestamp = new Date().toISOString();

    // Silent image simulation
    const mediaPath = await captureSilentMedia("image");

    await saveAlert(
      timestamp,
      location.coords.latitude,
      location.coords.longitude,
      0,
      mediaPath
    );

    await triggerLocalNotification(
      "SOS Triggered",
      "Your alert has been saved locally."
    );

    // Start listening for network reconnect
    startRetryOnNetworkReconnect();
  } catch (error) {
    console.error("Error triggering SOS:", error);
  }
}
