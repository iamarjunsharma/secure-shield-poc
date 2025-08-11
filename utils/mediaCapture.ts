import * as FileSystem from "expo-file-system";
import { Asset } from "expo-asset";

export async function captureSilentMedia(type: "image" | "video") {
  const asset = Asset.fromModule(
    type === "image"
      ? require("../assets/images/favicon.png")
      : require("../assets/images/favicon.png")
  );

  // Make sure it's available locally
  if (!asset.localUri) {
    await asset.downloadAsync();
  }

  const fileName = `${type}_${Date.now()}${type === "image" ? ".png" : ".mp4"}`;
  const destPath = FileSystem.documentDirectory + fileName;

  await FileSystem.copyAsync({
    from: asset.localUri!,
    to: destPath,
  });

  return destPath;
}
