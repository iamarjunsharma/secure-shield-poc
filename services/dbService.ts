import * as SQLite from "expo-sqlite";

let db: SQLite.SQLiteDatabase;

export async function initDB() {
  try {
    db = await SQLite.openDatabaseAsync("sos.db");
    await db.execAsync(`
      CREATE TABLE IF NOT EXISTS alerts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        timestamp TEXT,
        latitude REAL,
        longitude REAL,
        mediaPath TEXT,
        synced INTEGER
      );
    `);
    console.log("Database initialized");
  } catch (error) {
    console.error("DB init error:", error);
    throw error;
  }
}

export async function saveAlert(
  timestamp: string,
  latitude: number,
  longitude: number,
  synced: number,
  mediaPath: string
) {
  try {
    await db.runAsync(
      `INSERT INTO alerts (timestamp, latitude, longitude, mediaPath, synced) VALUES (?, ?, ?, ?, ?);`,
      [timestamp, latitude, longitude, mediaPath, synced]
    );
    console.log("Alert saved locally!");
  } catch (error) {
    console.log("Error saving alert", error);
    throw error;
  }
}

export async function getAlerts() {
  try {
    const allAlerts = await db.getAllAsync(
      `SELECT * FROM alerts ORDER BY id DESC;`
    );
    return allAlerts;
  } catch (error) {
    console.error("Error getting alerts:", error);
    throw error;
  }
}

export async function getUnsyncedAlerts() {
  try {
    const alerts = await db.getAllAsync(
      `SELECT * FROM alerts WHERE synced = 0`
    );
    console.log("Unsynced alerts fetched successfully!");

    return alerts;
  } catch (error) {
    console.log("Error getting unsynced alerts", error);
    throw error;
  }
}

export async function markAlertSynced(id: number) {
  try {
    await db.runAsync(`UPDATE alerts SET synced = 1 WHERE id = ?`, [id]);
    console.log("Alert synced successfully!", id);
  } catch (error) {
    console.log("Error marking alert as synced", error);
    throw error;
  }
}
