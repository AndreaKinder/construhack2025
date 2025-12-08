import HomeHeader from "../components/HomeHeader";
import ParallaxScrollView from "../components/parallax-scroll-view";
import { ThemedText } from "../components/themed-text";
import { ThemedView } from "../components/themed-view";
import { useState } from "react";
import { Image, StyleSheet, Switch, View } from "react-native";

const initialCameras = [
  {
    id: 1,
    name: "Salón",
    status: "Online",
    active: true,
    source: require("@/assets/images/comedor.png"),
  },
  {
    id: 2,
    name: "Cocina",
    status: "Online",
    active: true,
    source: require("@/assets/images/cocina.png"),
  },
  {
    id: 3,
    name: "Dormitorio Principal",
    status: "Online",
    active: true,
    source: require("@/assets/images/dormitorio.png"),
  },
];

export default function CamPersonal() {
  const [cameras, setCameras] = useState(initialCameras);

  const toggleCamera = (id: number) => {
    setCameras(
      cameras.map((cam) =>
        cam.id === id
          ? {
              ...cam,
              active: !cam.active,
              status: !cam.active ? "Online" : "Offline",
            }
          : cam,
      ),
    );
  };

  return (
    <ParallaxScrollView
      headerImage={<HomeHeader text="Cámaras Personales" />}
      headerBackgroundColor={{ light: "white", dark: "#1D3D47" }}
    >
      <ThemedView style={styles.container}>
        <ThemedView style={styles.grid}>
          {cameras.map((cam) => (
            <ThemedView key={cam.id} style={styles.card}>
              <View style={styles.snapshot}>
                {cam.active ? (
                  <Image
                    source={cam.source}
                    style={styles.snapshot}
                    resizeMode="cover"
                  />
                ) : (
                  <View
                    style={[
                      styles.offlineContainer,
                      { backgroundColor: "#333" },
                    ]}
                  >
                    <ThemedText style={styles.offlineText}>OFFLINE</ThemedText>
                  </View>
                )}
                <View style={styles.statusOverlay}>
                  <ThemedText style={styles.statusText}>
                    {cam.status}
                  </ThemedText>
                </View>
              </View>
              <ThemedView style={styles.info}>
                <ThemedText style={styles.name}>{cam.name}</ThemedText>
                <Switch
                  trackColor={{ false: "#767577", true: "#81b0ff" }}
                  thumbColor={cam.active ? "#f5dd4b" : "#f4f3f4"}
                  onValueChange={() => toggleCamera(cam.id)}
                  value={cam.active}
                />
              </ThemedView>
            </ThemedView>
          ))}
        </ThemedView>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    justifyContent: "center",
  },
  card: {
    width: "100%",
    maxWidth: 350,
    backgroundColor: "#f5f5f5",
    borderRadius: 12,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    marginBottom: 8,
  },
  snapshot: { height: 200, width: "100%", position: "relative" },
  offlineContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  offlineText: { color: "white", fontWeight: "bold" },
  statusOverlay: { position: "absolute", top: 10, right: 10 },
  statusText: {
    color: "white",
    fontWeight: "bold",
    backgroundColor: "rgba(0,0,0,0.6)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 12,
  },
  info: {
    padding: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  name: { fontSize: 16, fontWeight: "600" },
});
